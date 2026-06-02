/**
 * databaseActions.ts — Supabase Data Layer
 *
 * All reads/writes go through this module. Key design principles:
 * - Single supabase instance (singleton from supabaseClient.ts — no leakage)
 * - True UPSERT with conflict resolution on (user_email, course_id, exercise_id)
 * - Graceful fallback cascade for schema variations (snake_case vs camelCase columns)
 * - All functions are async and return typed results
 */
import { supabase } from './supabaseClient';

/* ────────────────────────────────────────────────────────────────────────────
   TYPE DEFINITIONS
   ──────────────────────────────────────────────────────────────────────────── */

export interface DBProgress {
  user_email?: string;
  email?: string;
  course_id?: string;
  courseId?: string;
  exercise_id?: string;
  exerciseId?: string;
  completed?: boolean;
  user_answer?: string;
  userAnswer?: string;
  completed_at?: string;
  completedAt?: string;
}

export interface DBUser {
  email: string;
  name: string;
  avatarSeed: string;
  avatar_seed?: string;
  bio?: string;
  targetRole?: string;
  target_role?: string;
  learningWhat?: string;
  learning_what?: string;
  learningWhy?: string;
  learning_why?: string;
}

/* ────────────────────────────────────────────────────────────────────────────
   USER PROFILE
   ──────────────────────────────────────────────────────────────────────────── */

/**
 * Fetch a single user's profile from the `users` table.
 */
export async function fetchUserProfileFromDb(email: string): Promise<DBUser | null> {
  if (!email) return null;
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      console.warn('[databaseActions] fetchUserProfileFromDb error:', error.message);
      return null;
    }

    if (data) {
      return {
        email: data.email,
        name: data.name || 'Student',
        avatarSeed: data.avatarSeed || data.avatar_seed || '1',
        bio: data.bio || 'Productive systems engineer looking to deploy efficient full-stack logic streams and secure multi-cloud targets.',
        targetRole: data.targetRole || data.target_role || 'ai-ml-integration-engineer',
        learningWhat: data.learning_what || data.learningWhat || '',
        learningWhy: data.learning_why || data.learningWhy || '',
      };
    }
    return null;
  } catch (err) {
    console.error('[databaseActions] fetchUserProfileFromDb exception:', err);
    return null;
  }
}

/**
 * Upsert (insert or update) a user profile record.
 * Uses email as the conflict key.
 */
export async function upsertUserProfileInDb(profile: DBUser): Promise<boolean> {
  if (!profile.email) return false;
  try {
    const payload = {
      email: profile.email,
      name: profile.name,
      avatarSeed: profile.avatarSeed,
      avatar_seed: profile.avatarSeed,
      bio: profile.bio || '',
      targetRole: profile.targetRole || 'ai-ml-integration-engineer',
      target_role: profile.targetRole || 'ai-ml-integration-engineer',
      learning_what: profile.learningWhat || profile.learning_what || '',
      learningWhat: profile.learningWhat || profile.learning_what || '',
      learning_why: profile.learningWhy || profile.learning_why || '',
      learningWhy: profile.learningWhy || profile.learning_why || '',
    };

    // Try upsert first (most efficient — requires a unique constraint on email)
    const { error: upsertErr } = await supabase
      .from('users')
      .upsert([payload], { onConflict: 'email' });

    if (!upsertErr) return true;

    // Fallback: manual select → update/insert
    console.warn('[databaseActions] upsertUserProfileInDb upsert failed, falling back:', upsertErr.message);
    const existing = await fetchUserProfileFromDb(profile.email);
    if (existing) {
      const { error } = await supabase
        .from('users')
        .update({ 
          name: profile.name, 
          avatarSeed: profile.avatarSeed, 
          bio: profile.bio, 
          targetRole: profile.targetRole,
          learning_what: profile.learningWhat || profile.learning_what || '',
          learningWhat: profile.learningWhat || profile.learning_what || '',
          learning_why: profile.learningWhy || profile.learning_why || '',
          learningWhy: profile.learningWhy || profile.learning_why || ''
        })
        .eq('email', profile.email);
      if (error) {
        console.error('[databaseActions] fallback update failed:', error.message);
        return false;
      }
    } else {
      const { error } = await supabase.from('users').insert([payload]);
      if (error) {
        console.error('[databaseActions] fallback insert failed:', error.message);
        return false;
      }
    }
    return true;
  } catch (err) {
    console.error('[databaseActions] upsertUserProfileInDb exception:', err);
    return false;
  }
}

/**
 * Persist only onboarding questions (learning_what, learning_why) to users table.
 */
export async function updateUserOnboarding(
  email: string,
  name: string,
  learningWhat: string,
  learningWhy: string
): Promise<boolean> {
  if (!email) return false;
  try {
    const { error } = await supabase
      .from('users')
      .upsert([
        {
          email,
          name,
          learning_what: learningWhat,
          learning_why: learningWhy,
        }
      ], { onConflict: 'email' });

    if (error) {
      console.error('[databaseActions] updateUserOnboarding failed:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[databaseActions] updateUserOnboarding exception:', err);
    return false;
  }
}

/**
 * Fetch all registered users (for the student directory search).
 */
export async function fetchAllUsersFromDb(): Promise<DBUser[]> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('email, name, avatarSeed, avatar_seed, bio, targetRole, target_role')
      .order('name', { ascending: true });

    if (error) {
      console.warn('[databaseActions] fetchAllUsersFromDb error:', error.message);
      return [];
    }

    return (data || []).map((u: any) => ({
      email: u.email,
      name: u.name || 'Student',
      avatarSeed: u.avatarSeed || u.avatar_seed || '1',
      bio: u.bio || '',
      targetRole: u.targetRole || u.target_role || 'ai-ml-integration-engineer',
    }));
  } catch (err) {
    console.error('[databaseActions] fetchAllUsersFromDb exception:', err);
    return [];
  }
}

/* ────────────────────────────────────────────────────────────────────────────
   COURSE PROGRESS
   ──────────────────────────────────────────────────────────────────────────── */

/**
 * Fetch all progress rows for a user from `user_course_progress`.
 * Tries `user_email` column first, falls back to `email` column.
 */
export async function fetchUserCourseProgress(email: string): Promise<DBProgress[]> {
  if (!email) return [];
  try {
    // Primary: filter by user_email
    const { data: rows1, error: err1 } = await supabase
      .from('user_course_progress')
      .select('*')
      .eq('user_email', email);

    if (!err1 && rows1 && rows1.length > 0) return rows1;

    // Fallback: filter by email column
    const { data: rows2, error: err2 } = await supabase
      .from('user_course_progress')
      .select('*')
      .eq('email', email);

    if (!err2 && rows2) return rows2;

    return [];
  } catch (err) {
    console.error('[databaseActions] fetchUserCourseProgress exception:', err);
    return [];
  }
}

/**
 * Persist a single exercise completion to `user_course_progress`.
 *
 * Uses Supabase UPSERT with conflict target `(user_email, course_id, exercise_id)`.
 * If the DB table doesn't have the unique constraint, falls back to a
 * select-then-update/insert pattern.
 *
 * @param email      - active user email (session identifier)
 * @param courseId   - course ID string (e.g. "web-engineering")
 * @param exerciseId - exercise ID (e.g. "web-entry-ex-1")
 * @param completed  - boolean completion flag
 * @param userAnswer - the answer string submitted by the user
 */
export async function updateUserCourseProgress(
  email: string,
  courseId: string,
  exerciseId: string,
  completed: boolean,
  userAnswer: string
): Promise<boolean> {
  if (!email || !courseId || !exerciseId) return false;

  const now = new Date().toISOString();

  // Canonical snake_case payload (matches standard Supabase migrations)
  const snakePayload = {
    user_email: email,
    course_id: courseId,
    exercise_id: exerciseId,
    completed,
    user_answer: userAnswer,
    completed_at: now,
  };

  try {
    /* ── Strategy 1: True UPSERT with conflict key ───────────────────────── */
    const { error: upsertErr } = await supabase
      .from('user_course_progress')
      .upsert([snakePayload], { onConflict: 'user_email,course_id,exercise_id' });

    if (!upsertErr) return true;

    console.warn('[databaseActions] upsert failed, falling back to select→update/insert:', upsertErr.message);

    /* ── Strategy 2: Select-then-update or insert ────────────────────────── */
    const { data: existing } = await supabase
      .from('user_course_progress')
      .select('id, user_email, email, course_id, courseId, exercise_id, exerciseId')
      .or(`user_email.eq.${email},email.eq.${email}`)
      .limit(500);

    const match = (existing || []).find((row: any) => {
      const rowCourse = row.course_id || row.courseId;
      const rowEx = row.exercise_id || row.exerciseId;
      return rowCourse === courseId && rowEx === exerciseId;
    });

    if (match) {
      // Update existing row — detect which column names the DB uses
      const emailCol = match.user_email ? 'user_email' : 'email';
      const courseCol = match.course_id ? 'course_id' : 'courseId';
      const exCol = match.exercise_id ? 'exercise_id' : 'exerciseId';

      const { error: updateErr } = await supabase
        .from('user_course_progress')
        .update({
          completed,
          user_answer: userAnswer,
          completed_at: now,
        })
        .eq(emailCol, email)
        .eq(courseCol, courseId)
        .eq(exCol, exerciseId);

      if (updateErr) {
        console.error('[databaseActions] fallback update failed:', updateErr.message);
        return false;
      }
    } else {
      // Insert new row — try snake_case, then camelCase
      const { error: insertErr } = await supabase
        .from('user_course_progress')
        .insert([snakePayload]);

      if (insertErr) {
        console.warn('[databaseActions] snake_case insert failed, trying camelCase:', insertErr.message);
        const { error: camelErr } = await supabase
          .from('user_course_progress')
          .insert([{
            email,
            courseId,
            exerciseId,
            completed,
            userAnswer,
            completedAt: now,
          }]);

        if (camelErr) {
          console.error('[databaseActions] all insert strategies exhausted:', camelErr.message);
          return false;
        }
      }
    }

    return true;
  } catch (err) {
    console.error('[databaseActions] updateUserCourseProgress exception:', err);
    return false;
  }
}

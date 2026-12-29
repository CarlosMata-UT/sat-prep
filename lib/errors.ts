import 'server-only';

interface DatabaseError
{
  code: string;
  message: string;
}

// Our own database messages are written for people. Others stay in the log.
export function toMessage(error: DatabaseError): string
{
  if (error.code === 'P0001' || error.code === 'P0002')
  {
    return error.message;
  }
  if (error.code === '23503')
  {
    return 'This is already in use, so it cannot be removed.';
  }
  console.error('Database error', error.code, error.message);
  return 'Something went wrong. Please try again.';
}

export function unwrap<T>(result: { data: T; error: DatabaseError | null }): NonNullable<T>
{
  if (result.error || result.data === null || result.data === undefined)
  {
    throw new Error(result.error?.message ?? 'No data returned.');
  }
  return result.data as NonNullable<T>;
}

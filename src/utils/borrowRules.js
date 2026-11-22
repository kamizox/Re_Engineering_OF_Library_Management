// src/utils/borrowRules.js
// Business rule for borrowing a book (used by the UI and by SVV lab test cases).

export const MAX_ACTIVE_BORROWS = 3;

/**
 * Decides if a user may borrow a book.
 * @param {object|null} user           logged-in user (null if not logged in)
 * @param {object} book                book record ({ id, availableCopies, ... })
 * @param {string[]} activeBorrowIds   ids of books this user has borrowed and not returned
 * @returns {{ allowed: boolean, reason: string }}
 */
export function canBorrow(user, book, activeBorrowIds = []) {
  // Condition 1: user must be logged in
  if (!user) {
    return { allowed: false, reason: 'Please sign in to borrow a book.' };
  }
  // Condition 2: at least one copy must be available
  if (!book || (book.availableCopies ?? 0) <= 0) {
    return { allowed: false, reason: 'No copies of this book are available right now.' };
  }
  // Condition 3: user must not have borrowed this same book already
  if (activeBorrowIds.includes(book.id)) {
    return { allowed: false, reason: 'You have already borrowed this book.' };
  }
  // Condition 4: user must be under the borrow limit
  if (activeBorrowIds.length >= MAX_ACTIVE_BORROWS) {
    return { allowed: false, reason: `Borrow limit reached (max ${MAX_ACTIVE_BORROWS} books).` };
  }
  return { allowed: true, reason: '' };
}

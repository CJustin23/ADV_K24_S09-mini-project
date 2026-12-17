// Hàm dùng chung cho chuẩn hóa mã nhập và tính số bản sách còn lại.

function trimInput(value) {
  return String(value ?? '').trim();
}

function normalizeCode(value) {
  return trimInput(value).toUpperCase();
}

function countActiveLoansForBook(loans, bookCode) {
  return loans.filter(loan => loan.book === bookCode && loan.return_date === null).length;
}

function availableCopies(book, loans) {
  return book.copies - countActiveLoansForBook(loans, book.code);
}

function formatBookLine(book, loans) {
  const remaining = availableCopies(book, loans);
  return `${book.code} | ${book.name} | ${book.author} | còn ${remaining}/${book.copies}`;
}

module.exports = {
  trimInput,
  normalizeCode,
  countActiveLoansForBook,
  availableCopies,
  formatBookLine,
};

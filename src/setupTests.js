import "@testing-library/jest-dom";

// keep tests deterministic and independent
beforeEach(() => {
  localStorage.clear();
});
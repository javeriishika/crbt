export const fetchTest = async () => {
  const res = await fetch("/api/tests/2/");
  if (!res.ok) {
    throw new Error("API failed");
  }
  return res.json();
};

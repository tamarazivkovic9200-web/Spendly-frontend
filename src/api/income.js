import api from "./axios";

export async function getIncome() {
  const res = await api.get("/income/");
  return res.data;
}

export async function updateIncome(value) {
  const res = await api.put("/income/", {
    monthly_income: value,
  });
  return res.data;
}

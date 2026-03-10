import { loadProfile } from "../../lib/profile";

it("should return a valid profile", async () => {
  const response = await loadProfile();

  expect(response.name).toBe("FELIPE DE ALMEIDA GOMES");
});

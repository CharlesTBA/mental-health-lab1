const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

(async () => {
  const response = await fetch(
    "https://router.huggingface.co/models/google/flan-t5-large",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        inputs: "Give a short calming message for someone feeling stressed."
      })
    }
  );
  const result = await response.json();
  console.log(result);
})();
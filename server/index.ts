import { createApp } from "./app";

const port = 3001;
const app = createApp();

app.listen(port, "127.0.0.1", () => {
  console.log(`Hugis API running at http://127.0.0.1:${port}`);
});


//khởi động server nè 

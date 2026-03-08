import { runEvaluations } from "../lib/evals/run";

runEvaluations()
  .then((results) => {
    console.log("Drift eval summaries");
    for (const row of results) {
      console.log(`${row.group}: ${row.passed}/${row.total} (${row.accuracy}%)`);
    }
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

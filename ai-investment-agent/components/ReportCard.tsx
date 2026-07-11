type Props = {
  report: any;
};

export default function ReportCard({ report }: Props) {
  return (
    <div className="mt-10 border rounded-lg p-6">

      <h2 className="text-3xl font-bold mb-4">
        {report.company}
      </h2>

      <h3 className="font-bold text-xl">Overview</h3>

      <p className="mb-5">{report.overview}</p>

      <h3 className="font-bold text-xl">Strengths</h3>

      <ul className="list-disc ml-6 mb-5">
        {report.strengths.map((item: string, index: number) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3 className="font-bold text-xl">Risks</h3>

      <ul className="list-disc ml-6 mb-5">
        {report.risks.map((item: string, index: number) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-5">

        <div className="bg-green-100 p-4 rounded">

          <h4 className="font-bold">
            Investment Score
          </h4>

          <p>{report.score}/100</p>

        </div>

        <div className="bg-blue-100 p-4 rounded">

          <h4 className="font-bold">
            Confidence
          </h4>

          <p>{report.confidence}%</p>

        </div>

      </div>

      <div className="mt-6">

        <h3 className="text-xl font-bold">
          Recommendation
        </h3>

        <p className="text-2xl font-bold text-green-600">
          {report.recommendation}
        </p>

        <p className="mt-3">
          {report.reason}
        </p>

      </div>

    </div>
  );
}
import { useParams } from 'react-router-dom';

export default function CampaignDetail() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Campaign Detail</h1>
      <p>캠페인 ID: {id}</p>
    </div>
  );
}

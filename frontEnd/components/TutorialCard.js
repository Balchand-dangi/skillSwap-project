import CollaborationButton from './CollaborationButton';

export default function TutorialCard({ t }) {
  const fileURL = `https://${process.env.NEXT_PUBLIC_S3_BUCKET}.s3.amazonaws.com/${t.fileKey}`;

  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <h3>{t.title}</h3>
      <p><strong>Skill:</strong> {t.skillTag}</p>
      <p><strong>By:</strong> {t.uploadedBy}</p>
      <a href={fileURL} target="_blank" rel="noreferrer">Open File</a>
      <div style={{ marginTop: 8 }}>
        <CollaborationButton tutorialId={t.tutorialId} />
      </div>
    </div>
  );
}

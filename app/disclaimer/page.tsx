export const metadata = {
  title: "免責事項",
  description: "天馬のタロットログの免責事項",
};

export default function DisclaimerPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <span>Disclaimer</span>
          <h2>免責事項</h2>
        </div>
        <div className="section-card">
          <p>
            当サイトの情報は可能な限り正確に掲載するよう努めていますが、内容の正確性や安全性を
            保証するものではありません。参拝やお出かけの際は必ず公式情報をご確認ください。
          </p>
          <p>
            当サイトを利用したことによる損害等について、一切の責任を負いかねます。
          </p>
        </div>
      </div>
    </section>
  );
}

export const metadata = {
  title: "プライバシーポリシー",
  description: "天馬のタロットログのプライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <span>Policy</span>
          <h2>プライバシーポリシー</h2>
        </div>
        <div className="section-card">
          <p>
            当サイトでは、アクセス解析や広告配信のためにCookieを利用する場合があります。
            取得した情報はサイト改善の目的にのみ利用し、第三者に提供することはありません。
          </p>
          <p>
            お問い合わせフォームから取得した個人情報は、ご連絡対応のために利用します。
            それ以外の目的で利用することはありません。
          </p>
          <p>
            アクセス解析にはGoogle AnalyticsおよびMicrosoft Clarityを使用します。Cookieの
            利用を希望されない場合は、ブラウザ設定で無効にしてください。
          </p>
        </div>
      </div>
    </section>
  );
}

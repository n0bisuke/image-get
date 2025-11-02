/**
 * Teams Webhook送信テストプログラム
 * Power Automate経由でTeamsにメッセージを送信します
 */

const webhookUrl = 'https://default65d0026610c64ce1b153ade7eecc54.f1.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/33aa5cd79b234409bfbb5e676d0e42b4/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=3_PZ2O-YD2OKuGe_tH5VgoitWb68X3CRexBrnUcqtx4';

// テスト用のメッセージペイロード
const testPayload = {
  title: 'Webhook テスト',
  message: 'これはTeams Webhookのテストメッセージです',
  timestamp: new Date().toISOString(),
  status: 'success'
};

async function sendWebhook() {
  console.log('🚀 Teams Webhookテストを開始します...\n');
  console.log('📤 送信先URL:', webhookUrl);
  console.log('📦 ペイロード:', JSON.stringify(testPayload, null, 2));
  console.log('\n⏳ 送信中...\n');

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testPayload)
    });

    console.log('✅ レスポンスを受信しました');
    console.log('📊 ステータスコード:', response.status);
    console.log('📝 ステータステキスト:', response.statusText);

    // レスポンスボディを取得
    const contentType = response.headers.get('content-type');
    let responseBody;

    if (contentType && contentType.includes('application/json')) {
      responseBody = await response.json();
      console.log('📄 レスポンスボディ (JSON):', JSON.stringify(responseBody, null, 2));
    } else {
      responseBody = await response.text();
      console.log('📄 レスポンスボディ (テキスト):', responseBody);
    }

    if (response.ok) {
      console.log('\n✨ Webhook送信成功！Teamsにメッセージが届いているはずです。');
      return true;
    } else {
      console.log('\n❌ Webhook送信失敗');
      return false;
    }
  } catch (error) {
    console.error('\n❌ エラーが発生しました:');
    console.error('エラーメッセージ:', error.message);
    console.error('エラー詳細:', error);
    return false;
  }
}

// スクリプトの実行
sendWebhook()
  .then(success => {
    process.exit(success ? 0 : 1);
  })
  .catch(error => {
    console.error('予期しないエラー:', error);
    process.exit(1);
  });

#!/usr/bin/env node

/**
 * Gyazo Latest Image Fetcher
 * Gyazo APIを使用して最新の画像を取得して表示するスクリプト
 */

// 環境変数からアクセストークンを取得
const GYAZO_ACCESS_TOKEN = process.env.GYAZO_ACCESS_TOKEN;

if (!GYAZO_ACCESS_TOKEN) {
  console.error('Error: GYAZO_ACCESS_TOKEN is not set');
  console.error('Please set your Gyazo access token:');
  console.error('  export GYAZO_ACCESS_TOKEN="your_access_token_here"');
  process.exit(1);
}

/**
 * Gyazo APIから画像一覧を取得
 * @returns {Promise<Array>} 画像データの配列
 */
async function fetchGyazoImages() {
  const apiUrl = 'https://api.gyazo.com/api/images';
  
  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${GYAZO_ACCESS_TOKEN}`
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const images = await response.json();
    return images;
  } catch (error) {
    console.error('Error fetching images from Gyazo API:', error.message);
    throw error;
  }
}

/**
 * 最新の画像情報を表示
 * @param {Array} images 画像データの配列
 */
function displayLatestImage(images) {
  if (!images || images.length === 0) {
    console.log('No images found in your Gyazo account.');
    return;
  }

  // 最新の画像（配列の最初の要素）を取得
  const latestImage = images[0];

  console.log('\n=== Latest Gyazo Image ===');
  console.log(`Image ID: ${latestImage.image_id}`);
  console.log(`URL: ${latestImage.url}`);
  console.log(`Permalink: ${latestImage.permalink_url}`);
  console.log(`Created at: ${latestImage.created_at}`);
  
  if (latestImage.type) {
    console.log(`Type: ${latestImage.type}`);
  }
  
  console.log('==========================\n');
}

/**
 * メイン処理
 */
async function main() {
  console.log('Fetching latest image from Gyazo...\n');
  
  try {
    const images = await fetchGyazoImages();
    displayLatestImage(images);
    
    console.log(`Total images in account: ${images.length}`);
  } catch (error) {
    console.error('Failed to fetch and display image.');
    process.exit(1);
  }
}

// スクリプト実行
main();
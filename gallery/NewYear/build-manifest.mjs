#!/usr/bin/env node
/**
 * 扫描 assets/images 与 assets/videos，生成 assets/manifest.json。
 * 页面优先按清单加载素材，避免逐个探测不存在的文件产生大量 404。
 *
 * 用法：node build-manifest.mjs
 * 新增或删除素材后重新运行一次即可。
 */
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TARGETS = {
  images: { dir: 'assets/images', re: /\.(jpe?g|png|gif|webp)$/i },
  videos: { dir: 'assets/videos', re: /\.(mp4|webm|mov)$/i },
};

const order = (name) => {
  const m = name.match(/\((\d+)\)/);
  return m ? Number(m[1]) : Number.MAX_SAFE_INTEGER;
};

const manifest = {};
for (const [key, { dir, re }] of Object.entries(TARGETS)) {
  let files = [];
  try {
    files = readdirSync(join(process.cwd(), dir))
      .filter((f) => re.test(f))
      .sort((a, b) => order(a) - order(b));
  } catch {
    console.warn(`跳过 ${dir}（目录不存在）`);
  }
  manifest[key] = files;
  console.log(`${dir}: ${files.length} 个文件`);
}

writeFileSync(
  join(process.cwd(), 'assets/manifest.json'),
  JSON.stringify(manifest, null, 2) + '\n'
);
console.log('已写入 assets/manifest.json');

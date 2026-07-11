import fs from 'fs';
import path from 'path';

const dir = './src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Remove multi-line props
  content = content.replace(/\s+(initial|whileInView|viewport|transition|whileHover|whileTap|exit)=\{[\s\S]*?\}(?=\s+(className|id|key|style|onClick|href|target|rel))/g, '');
  content = content.replace(/\s+(initial|whileInView|viewport|transition|whileHover|whileTap|exit)=\{[\s\S]*?\}(?=\s*\/?>)/g, '');
  
  fs.writeFileSync(filePath, content);
}
console.log('Cleaned');

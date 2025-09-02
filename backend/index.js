// backend/index.js
const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const path = require('path');

const app = express();
app.use(cors()); // 允许前端跨域访问
app.use(express.json()); // 解析 JSON 请求体

// 示例接口：执行 ffmpeg
app.post('/convert', (req, res) => {
  const { inputPath, outputPath, options } = req.body;

  // 拼接命令
  const ffmpegCmd = `ffmpeg -i "${inputPath}" ${options || ''} "${outputPath}"`;

  exec(ffmpegCmd, (error, stdout, stderr) => {
    if (error) {
      console.error(stderr);
      return res.status(500).json({ error: stderr });
    }
    res.json({ message: 'Conversion complete', output: outputPath });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
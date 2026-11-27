import express from 'express';
const router = express.Router();

router.get('/hello', (req, res) => {
  res.json({
    code: 200,
    msg: 'Hello 你的test项目已经成功运行啦！',
    data: null
  });
});

export { router };

import express from 'express';
import { router } from './routes/index.js';
import config from '../config/index.js';

const app = express();

// 挂载静态资源目录
app.use(express.static('public'));
// 挂载路由接口
app.use('/api', router);

// 启动服务
app.listen(config.port, () => {
  console.log(`✅ 项目服务已成功启动，访问地址：http://localhost:${config.port}`);
});

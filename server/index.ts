/**
 * node 启动服务
 * 1. 创建应用
 * 2. 写接口
 * 3. 监听端口
 * 
 * 使用 nodemon 去启动 后端
 * nodemon 会监听文件的改动,文件一旦改动,就重启
 * 
*/

import path from 'path';
import express from 'express';
import cors from 'cors';

// 1.创建应用
const app = express();

// 中间层
// 前端传过来的数据是json 格式的
app.use(express.json());
// 允许跨域请求
app.use(cors());


// 2. 写接口
app.get("/api/user/:id", (req: express.Request<{ id: string }>, res: express.Response) => {
  // req: 拿到前端传递过来的信息
  // res: 可以传递给前端的 api 对象
  const id = req.params?.id;
  const user = {
    id,
    name:'张三',
    age:12
  }
  res.json({
    data: user,
    message: '成功',
    success: true
  });
});

app.post("/api/course", (req: express.Request, res: express.Response) => {
  const version = req.body.version;
  const data = {
    version,
    name:'angular'
  };

  res.json({
    data,
    message: '成功',
    success: true
  })
});

// 超时接口
app.get("/api/timeout", (req: express.Request, res: express.Response) => {
  const data = {
    version: "22",
    name: 'angular'
  };
  setTimeout(()=> {
    res.json({
      data,
      message: '成功',
      success: true,
    })
  },3000);
});

app.get("/api/auth/:id", (req: express.Request<{ id: string }>, res: express.Response) => {
  const id = req.params.id;
  if (id == '99') {
    res.status(404).json({
      success: false,
      message: '用户不存在',
      data: null
    })
  }
  const user = {
    id,
    name: '李四',
    age: 90
  } 
  res.json({
    data: user,
    message: '成功',
    success: true
  })
});

// 验证名字是否合格
app.get("/api/check-username",(req: express.Request<{name: string}>, res: express.Response) => {
  const name = req.query['name'];
  const data = {
    available: name === '张三' ? false : true
  }
  setTimeout(()=>{
    res.json({
      data,
      message: "成功",
      success: true
    });
  },3000)
})

// 3. 监听端口
app.listen(8080, () => {
  console.log('Server started on port 8080')
});
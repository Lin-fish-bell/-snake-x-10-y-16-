// 基础常量与工具
const GRID_SIZE = 28; // 单元格像素（明亮主题下更清晰）
const GRID_COUNT = 20; // 20x20 网格，对应 560px 画布
const TICK_MS_BASE = 130; // 蛇移动基础速度

/** 随机辅助 */
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// 题库数据：4 模块 x 10 题
const QUESTION_BANK = [
  {
    name: '计算机基础知识',
    items: [
      { q: '计算机硬件中，被称为 “大脑” 的部件是？', opts: ['内存','CPU','硬盘','显卡'], ans: 'B' },
      { q: '下列不属于输入设备的是？', opts: ['键盘','鼠标','显示器','扫描仪'], ans: 'C' },
      { q: '1GB 等于多少 MB？', opts: ['100','512','1024','2048'], ans: 'C' },
      { q: '操作系统的主要功能是？', opts: ['播放音乐','管理计算机资源','编辑文档','上网浏览'], ans: 'B' },
      { q: '下列哪项是计算机病毒的特性？', opts: ['免疫性','传染性','友好性','自愈性'], ans: 'B' },
      { q: '计算机网络中，常用的局域网缩写是？', opts: ['LAN','WAN','MAN','Internet'], ans: 'A' },
      { q: '下列哪个是常见的操作系统？', opts: ['Word','Windows','Photoshop','Excel'], ans: 'B' },
      { q: '计算机的基本组成包括硬件和？', opts: ['主机','软件','显示器','键盘'], ans: 'B' },
      { q: '断电后会丢失数据的存储设备是？', opts: ['硬盘','U盘','内存','光盘'], ans: 'C' },
      { q: '下列哪项不属于输出设备？', opts: ['打印机','音箱','扫描仪','显示器'], ans: 'C' },
    ]
  },
  {
    name: '网络与互联网基础',
    items: [
      { q: '互联网的英文名称是？', opts: ['Intranet','Internet','Extranet','LAN'], ans: 'B' },
      { q: '正确的 IP 地址格式是？', opts: ['www.baidu.com','192.168.1.1','abc@163.com','http://google.com'], ans: 'B' },
      { q: 'HTTP 协议主要用于？', opts: ['文件传输','电子邮件','网页传输','远程登录'], ans: 'C' },
      { q: '下列哪个是常用的搜索引擎？', opts: ['Word','Excel','Baidu','Photoshop'], ans: 'C' },
      { q: 'URL 的含义是？', opts: ['统一资源定位符','文件传输协议','超文本标记语言','域名系统'], ans: 'A' },
      { q: '网络安全防护措施是？', opts: ['关闭防火墙','使用弱密码','安装杀毒软件','随意点不明链接'], ans: 'C' },
      { q: 'WIFI 使用的传输介质是？', opts: ['网线','光纤','无线电波','电话线'], ans: 'C' },
      { q: '电子邮件地址格式是？', opts: ['www.qq.com','192.168.0.1','user@qq.com','http://mail.163.com'], ans: 'C' },
      { q: '域名 .com 通常表示？', opts: ['教育机构','商业机构','政府部门','非营利组织'], ans: 'B' },
      { q: '不属于即时通讯工具的是？', opts: ['微信','QQ','电子邮件','钉钉'], ans: 'C' },
    ]
  },
  {
    name: '办公软件应用',
    items: [
      { q: 'Word 中，Ctrl+C 的功能是？', opts: ['复制','粘贴','剪切','保存'], ans: 'A' },
      { q: 'Excel 中用于求和的函数？', opts: ['MAX()','MIN()','SUM()','AVERAGE()'], ans: 'C' },
      { q: 'PowerPoint 放映模式快捷键？', opts: ['F5','Ctrl+S','Alt+F4','Ctrl+P'], ans: 'A' },
      { q: 'Word 中设置段落对齐使用哪个菜单？', opts: ['插入','格式','工具','视图'], ans: 'B' },
      { q: 'Excel 中单元格 A1 表示？', opts: ['第A列第1行','第1列第A行','第A行第1列','第1行第A列'], ans: 'A' },
      { q: 'PPT 幻灯片切换效果在哪设置？', opts: ['编辑','视图','幻灯片放映','插入'], ans: 'C' },
      { q: 'Word 统计字数使用？', opts: ['拼写检查','字数统计','查找替换','格式刷'], ans: 'B' },
      { q: 'Excel 图表类型不包括？', opts: ['柱状图','折线图','流程图','饼图'], ans: 'C' },
      { q: 'Word 中“页眉页脚”位于？', opts: ['文件','编辑','视图','插入'], ans: 'D' },
      { q: 'PPT 中插入表格用哪个菜单？', opts: ['表格','插入','格式','工具'], ans: 'B' },
    ]
  },
  {
    name: '信息技术与社会',
    items: [
      { q: '属于人工智能应用的是？', opts: ['普通计算器','智能语音助手','固定电话','手电筒'], ans: 'B' },
      { q: '大数据的基本特征不包括？', opts: ['大量','高速','单一','多样'], ans: 'C' },
      { q: '不属于个人信息保护范畴？', opts: ['身份证号','银行卡密码','公开的新闻','家庭住址'], ans: 'C' },
      { q: '物联网的核心是？', opts: ['物品识别','互联网','传感器','云计算'], ans: 'C' },
      { q: '绿色计算的做法是？', opts: ['长时间不关机','使用节能模式','随意丢弃电子垃圾','使用高耗能设备'], ans: 'B' },
      { q: '虚拟现实技术缩写？', opts: ['AR','VR','AI','IoT'], ans: 'B' },
      { q: '不属于信息技术伦理问题？', opts: ['网络谣言','信息共享','黑客攻击','盗版软件'], ans: 'B' },
      { q: '云计算的服务模式不包括？', opts: ['IaaS','PaaS','SaaS','NaaS'], ans: 'D' },
      { q: '体现信息技术积极影响？', opts: ['网络沉迷','信息共享','隐私泄露','网络诈骗'], ans: 'B' },
      { q: '区块链技术的主要特点？', opts: ['集中式','可篡改','去中心化','封闭性'], ans: 'C' },
    ]
  }
];

// DOM 引用
const $ = (sel) => document.querySelector(sel);
const screenStart = $('#screen-start');
const screenGame = $('#screen-game');
const screenEnd = $('#screen-end');
const btnReset = $('#btn-reset');
const btnHowto = $('#btn-howto');
const modalHowto = $('#modal-howto');
const btnCloseHowto = $('#btn-close-howto');
const btnRetry = $('#btn-retry');
const btnNext = $('#btn-next');
const btnHome = $('#btn-home');
const statModule = $('#stat-module');
const progressBar = $('#progress-bar');
const statProgress = $('#stat-progress');
const statScore = $('#stat-score');
const questionText = $('#question-text');
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const deathOverlay = document.getElementById('death-overlay');

// 结束面板元素
const endTitle = $('#end-title');
const endModule = $('#end-module');
const endCorrect = $('#end-correct');
const endScore = $('#end-score');
const endTime = $('#end-time');

// 游戏状态
const initialState = () => ({
  moduleIndex: null,
  questionIndex: 0,
  score: 0,
  correctCount: 0,
  startTime: 0,
  isOver: false,
  // 蛇
  snake: [{ x: 10, y: 16 }],
  direction: { x: 1, y: 0 },
  nextDirection: { x: 1, y: 0 },
  foods: [], // 4 个选项果实
  tickMs: TICK_MS_BASE,
});

let state = initialState();
let rafId = null;
let lastTick = 0;

// 工具函数
function setScreen(id){
  [screenStart, screenGame, screenEnd].forEach(s=>s.classList.remove('active'));
  id.classList.add('active');
}

function resetGameToStart(){
  cancelAnimationFrame(rafId);
  state = initialState();
  // 重置分数显示
  statScore.textContent = '0';
  setScreen(screenStart);
}

function startModule(moduleIndex){
  state = initialState();
  state.moduleIndex = moduleIndex;
  state.startTime = performance.now();
  statModule.textContent = QUESTION_BANK[moduleIndex].name;
  setScreen(screenGame);
  // 初始化蛇的位置和方向
  state.snake = [{ x: 10, y: 16 }];
  state.direction = { x: 1, y: 0 };
  state.nextDirection = { x: 1, y: 0 };
  // 初始化分数显示
  statScore.textContent = '0';
  loadQuestion();
  lastTick = performance.now();
  rafId = requestAnimationFrame(gameLoop);
}

function loadQuestion(){
  const mod = QUESTION_BANK[state.moduleIndex];
  if(state.questionIndex >= mod.items.length){
    return showEnd(true);
  }
  const item = mod.items[state.questionIndex];
  questionText.textContent = `第 ${state.questionIndex+1} 题：${item.q}`;
  // 进度条显示已完成题数（questionIndex），文本显示当前题序
  statProgress.textContent = `${state.questionIndex+1} / 10`;
  progressBar.style.width = `${(state.questionIndex/10)*100}%`;
  
  // 更新分数显示
  statScore.textContent = String(state.score);

  // 左侧显示选项文字
  const optMap = { A: '#opt-A', B: '#opt-B', C: '#opt-C', D: '#opt-D' };
  ;['A','B','C','D'].forEach((k,i)=>{
    const el = document.querySelector(optMap[k]);
    if(el) el.textContent = item.opts[i];
  });

  // 生成四个选项果实 A-D
  const labels = ['A','B','C','D'];
  const occupied = new Set();
  // 避免果实生成在蛇身上
  state.snake.forEach(seg => occupied.add(`${seg.x},${seg.y}`));
  state.foods = labels.map((label)=>{
    let x, y; 
    do{
      x = randomInt(1, GRID_COUNT-2); // 避免贴边
      y = randomInt(1, GRID_COUNT-2);
    }while(occupied.has(`${x},${y}`));
    occupied.add(`${x},${y}`);
    return { x, y, label };
  });
}

// 绘制
function clearCanvas(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
}

function drawSnake(){
  state.snake.forEach((seg, idx)=>{
    const px = seg.x * GRID_SIZE;
    const py = seg.y * GRID_SIZE;
    if(idx===0){
      // 蛇头（带眼睛）
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(px+2, py+2, GRID_SIZE-4, GRID_SIZE-4);
      const dir = state.direction;
      const eyeR = Math.max(2, Math.floor(GRID_SIZE * 0.08));
      let e1x, e1y, e2x, e2y;
      if(dir.x === 1 && dir.y === 0){
        e1x = px + GRID_SIZE - 8; e1y = py + 8;
        e2x = px + GRID_SIZE - 8; e2y = py + GRID_SIZE - 8;
      }else if(dir.x === -1 && dir.y === 0){
        e1x = px + 8; e1y = py + 8;
        e2x = px + 8; e2y = py + GRID_SIZE - 8;
      }else if(dir.x === 0 && dir.y === -1){
        e1x = px + 8; e1y = py + 8;
        e2x = px + GRID_SIZE - 8; e2y = py + 8;
      }else{ // 向下
        e1x = px + 8; e1y = py + GRID_SIZE - 8;
        e2x = px + GRID_SIZE - 8; e2y = py + GRID_SIZE - 8;
      }
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(e1x, e1y, eyeR, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(e2x, e2y, eyeR, 0, Math.PI*2); ctx.fill();
    }else{
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(px+2, py+2, GRID_SIZE-4, GRID_SIZE-4);
    }
  });
}

function drawFoods(){
  const colorBy = { A:'#60a5fa', B:'#f472b6', C:'#f59e0b', D:'#34d399' };
  ctx.font = 'bold 16px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  state.foods.forEach(f=>{
    const cx = f.x * GRID_SIZE + GRID_SIZE/2;
    const cy = f.y * GRID_SIZE + GRID_SIZE/2;
    ctx.fillStyle = colorBy[f.label];
    ctx.beginPath();
    ctx.arc(cx, cy, GRID_SIZE*0.48, 0, Math.PI*2); // 更大
    ctx.fill();
    ctx.fillStyle = '#08121c';
    ctx.fillText(f.label, cx, cy+1);
  });
}

// 游戏循环
function gameLoop(timestamp){
  if(state.isOver) return;
  const delta = timestamp - lastTick;
  if(delta >= state.tickMs){
    lastTick = timestamp;
    step();
    render();
  }
  rafId = requestAnimationFrame(gameLoop);
}

function step(){
  // 应用下一方向（防止180度连续冲突）
  const { x:nx, y:ny } = state.nextDirection;
  const head = { ...state.snake[0] };
  let newHead = { x: head.x + nx, y: head.y + ny };
  // 边界穿越（环形地图）
  newHead.x = (newHead.x + GRID_COUNT) % GRID_COUNT;
  newHead.y = (newHead.y + GRID_COUNT) % GRID_COUNT;
  // 撞到自己
  if(state.snake.some((s, i)=> i>0 && s.x===newHead.x && s.y===newHead.y)){
    return showEnd(false, '咬到自己了！');
  }

  // 吃果实
  const foodIndex = state.foods.findIndex(f=> f.x===newHead.x && f.y===newHead.y);
  if(foodIndex !== -1){
    const eaten = state.foods[foodIndex];
    state.snake.unshift(newHead); // 增长

    const mod = QUESTION_BANK[state.moduleIndex];
    const item = mod.items[state.questionIndex];
    const isCorrect = eaten.label === item.ans;

    if(isCorrect){
      state.score += 10; // 基础分
      state.correctCount += 1;
      state.questionIndex += 1;
      // 更新分数显示
      statScore.textContent = String(state.score);
      // 答对题目时蛇增长，不重置位置（newHead 已经在上面 unshift 到 snake 中了）
      positiveBurst(newHead);
      setTimeout(()=>{
        loadQuestion();
      }, 400);
    }else{
      return showEnd(false, '选择错误，继续加油！');
    }
    return; // 本 tick 结束
  }

  // 正常移动
  state.snake.unshift(newHead);
  state.snake.pop();
  state.direction = state.nextDirection;
}

function render(){
  clearCanvas();
  drawFoods();
  drawSnake();
}

// 正确回答粒子动画
const bursts = [];
function positiveBurst(gridPos){
  const cx = gridPos.x * GRID_SIZE + GRID_SIZE/2;
  const cy = gridPos.y * GRID_SIZE + GRID_SIZE/2;
  const parts = Array.from({length: 18}).map(()=>({
    x: cx,
    y: cy,
    vx: (Math.random()-0.5)*4,
    vy: (Math.random()-0.5)*4,
    life: 18
  }));
  bursts.push(parts);
  // 临时渲染层
  const anim = () => {
    parts.forEach(p=>{
      p.x += p.vx; p.y += p.vy; p.life -= 1;
      ctx.fillStyle = 'rgba(56,189,248,0.8)';
      ctx.fillRect(p.x, p.y, 3, 3);
    });
    if(parts[0].life > 0){
      requestAnimationFrame(anim);
    }
  };
  requestAnimationFrame(anim);
}

// 结束与统计
function showEnd(isPass, msg){
  state.isOver = true;
  cancelAnimationFrame(rafId);
  // 在画布上显示死亡遮罩（仅失败时）
  if(!isPass && deathOverlay){ deathOverlay.style.display = 'flex'; }

  const elapsed = Math.max(1, Math.round((performance.now() - state.startTime)/1000));
  // 速度奖励（越快越高）
  const speedBonus = isPass ? Math.max(0, 100 - elapsed) : 0;
  const finalScore = state.score + speedBonus;

  endTitle.textContent = isPass ? '恭喜通关本模块！' : (msg || '本轮结束');
  endModule.textContent = QUESTION_BANK[state.moduleIndex]?.name || '-';
  endCorrect.textContent = String(state.correctCount);
  endScore.textContent = String(finalScore);
  endTime.textContent = `${elapsed}s`;

  // 展示本题题目与选项（仅在失败或通关最后一题时也可展示上一题）
  const mod = QUESTION_BANK[state.moduleIndex];
  const idx = Math.min(state.questionIndex, mod.items.length - 1);
  const item = mod.items[idx];
  const endQ = document.getElementById('end-question-text');
  const endOptA = document.getElementById('end-opt-A');
  const endOptB = document.getElementById('end-opt-B');
  const endOptC = document.getElementById('end-opt-C');
  const endOptD = document.getElementById('end-opt-D');
  if(item){
    endQ.textContent = `第 ${idx+1} 题：${item.q}`;
    [endOptA, endOptB, endOptC, endOptD].forEach((el, i)=>{
      if(el) el.textContent = item.opts[i];
    });
  }

  // 根据是否通过显示不同按钮
  // 规则：答错需重试当前题目，不提供“下一题”跳过
  btnRetry.style.display = isPass ? 'none' : 'inline-block';
  btnNext.style.display = 'none';

  setScreen(screenEnd);
}

// 方向控制（键盘+触控）
const keyToDir = {
  ArrowUp:{x:0,y:-1}, ArrowDown:{x:0,y:1}, ArrowLeft:{x:-1,y:0}, ArrowRight:{x:1,y:0},
  w:{x:0,y:-1}, s:{x:0,y:1}, a:{x:-1,y:0}, d:{x:1,y:0},
  W:{x:0,y:-1}, S:{x:0,y:1}, A:{x:-1,y:0}, D:{x:1,y:0},
};
const dirMap = {
  up: {x:0,y:-1}, down: {x:0,y:1}, left: {x:-1,y:0}, right: {x:1,y:0}
};

function handleDirection(dir){
  if(!dir || state.isOver) return;
  // 禁止直接 180 度反向
  if(dir.x + state.direction.x === 0 && dir.y + state.direction.y === 0) return;
  state.nextDirection = dir;
}

// 键盘控制
document.addEventListener('keydown', (e)=>{
  const dir = keyToDir[e.key];
  handleDirection(dir);
});

// 触控控制（延迟绑定，确保DOM加载完成）
function initMobileControls(){
  document.querySelectorAll('.control-btn').forEach(btn => {
    btn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const dir = dirMap[btn.getAttribute('data-dir')];
      handleDirection(dir);
    });
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const dir = dirMap[btn.getAttribute('data-dir')];
      handleDirection(dir);
    });
  });
}

// 滑动控制
function initSwipeControls(){
  const swipeControl = document.getElementById('swipe-control');
  if(!swipeControl) return;
  
  let startX = 0, startY = 0;
  let isSwipeActive = false;
  
  // 触摸开始
  swipeControl.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    isSwipeActive = true;
  });
  
  // 触摸移动
  swipeControl.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if(!isSwipeActive) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;
    const threshold = 30; // 滑动阈值
    
    // 清除所有箭头高亮
    document.querySelectorAll('.swipe-arrow').forEach(arrow => {
      arrow.classList.remove('active');
    });
    
    // 判断滑动方向并高亮对应箭头
    if(Math.abs(deltaX) > Math.abs(deltaY)){
      if(deltaX > threshold){
        document.querySelector('.swipe-right').classList.add('active');
      }else if(deltaX < -threshold){
        document.querySelector('.swipe-left').classList.add('active');
      }
    }else{
      if(deltaY > threshold){
        document.querySelector('.swipe-down').classList.add('active');
      }else if(deltaY < -threshold){
        document.querySelector('.swipe-up').classList.add('active');
      }
    }
  });
  
  // 触摸结束
  swipeControl.addEventListener('touchend', (e) => {
    e.preventDefault();
    if(!isSwipeActive) return;
    
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;
    const threshold = 30;
    
    // 判断最终滑动方向
    if(Math.abs(deltaX) > Math.abs(deltaY)){
      if(deltaX > threshold){
        handleDirection({x:1, y:0}); // 右
      }else if(deltaX < -threshold){
        handleDirection({x:-1, y:0}); // 左
      }
    }else{
      if(deltaY > threshold){
        handleDirection({x:0, y:1}); // 下
      }else if(deltaY < -threshold){
        handleDirection({x:0, y:-1}); // 上
      }
    }
    
    // 清除高亮
    setTimeout(() => {
      document.querySelectorAll('.swipe-arrow').forEach(arrow => {
        arrow.classList.remove('active');
      });
    }, 200);
    
    isSwipeActive = false;
  });
}

// 事件绑定
document.querySelectorAll('.module-card').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const idx = Number(btn.getAttribute('data-module'));
    startModule(idx);
  });
});

btnReset.addEventListener('click', resetGameToStart);
btnHome.addEventListener('click', resetGameToStart);

btnHowto.addEventListener('click', ()=>{
  modalHowto.classList.remove('hidden');
  modalHowto.setAttribute('aria-hidden', 'false');
});
btnCloseHowto.addEventListener('click', ()=>{
  modalHowto.classList.add('hidden');
  modalHowto.setAttribute('aria-hidden', 'true');
});

btnRetry.addEventListener('click', ()=>{
  // 重试当前题：重置游戏状态但保持当前题目进度
  state.isOver = false;
  if(deathOverlay){ deathOverlay.style.display = 'none'; }
  setScreen(screenGame);
  
  // 重置蛇到初始状态，但保持当前题目索引
  state.snake = [{ x: 10, y: 16 }];
  state.direction = { x: 1, y: 0 };
  state.nextDirection = { x: 1, y: 0 };
  
  // 更新分数显示
  statScore.textContent = String(state.score);
  
  // 重新加载当前题目
  loadQuestion();
  lastTick = performance.now();
  rafId = requestAnimationFrame(gameLoop);
});

btnNext.addEventListener('click', ()=>{
  // 已禁用跳过逻辑，保留空处理以防误触
});

// 初始
setScreen(screenStart);
// 初始化手机触控
initMobileControls();
// 初始化滑动控制
initSwipeControls();



const STORAGE_KEY = "thaiChineseCoach.v1";
const COACH_NAME = "“语”宙五口人老师";
const HSK12_WORDS = new Set(["爱","八","爸爸","吧","白天","百","半","包子","杯子","本","边","病","不","不客气","不要","菜","茶","唱","超市","车","吃","出租车","穿","打电话","大","大家","大学","大学生","到","的","第","弟弟","点","店","电话","电脑","电视","电影","电影院","东西","都","读","读书","对","对不起","多","多少","儿子","二","饭","饭店","房间","非常","飞机","分","分钟","高兴","歌","哥哥","个","给","公司","工作","狗","贵","国","还","孩子","语","字","好吃","好看","好听","好玩儿","号","喝","和","很","后","回","会","火车","鸡蛋","几","家","家人","见","件","饺子","叫","姐姐","今年","今天","九","觉得","开","开车","看","看病","看见","可以","课","口","块","来","老师","了","冷","里","两","零","六","妈妈","吗","买","卖","忙","猫","没关系","没事","没有","妹妹","们","米饭","面包","面条儿","明年","明天","名字","哪","哪个","哪里","哪儿","哪些","那","那边","那个","那里","那儿","那些","男","男朋友","呢","能","你","你好","你们","年","您","牛奶","女","女儿","女朋友","女士","朋友","便宜","漂亮","苹果","七","起床","千","前","钱","请","请问","去","去年","热","人","认识","日","三","商店","上","上班","上课","上午","上学","少","谁","什么","生病","十","时候","时间","事","是","手机","书","书店","水","水果","睡","睡觉","说","说话","四","岁","他","它","她","他们","它们","她们","太","天","天气","听","听见","同学","外","外边","玩","晚","晚饭","晚上","喂","问","问题","我","我们","五","午饭","喜欢","下","下雨","下班","下课","下午","先生","现在","想","小","小朋友","小时","小学","小学生","些","写","谢谢","新","星期","星期日","星期天","休息","学","学生","学习","学校","雪","要","也","一","衣服","医生","医院","一半","一下","椅子","一点儿","一些","有","有的","有点儿","有些","雨","元","月","再","在","再见","早","早饭","早上","怎么","怎么样","找","这","这边","这个","这里","这儿","这些","真","正在","只","知道","中国","中文","中午","中学","中学生","住","桌子","昨天","坐","做","做饭","啊","爱好","白色","班","帮","帮忙","包","本子","比","笔","别","不错","不好意思","长","车站","出","出国","出来","出门","出去","床","词","次","从","从小","错","打","打车","打开","但","但是","得","地","等","地铁","点","懂","动","饭馆","飞","高","高中","告诉","个子","跟","公交车","过","过来","过年","过去","还是","黑色","红茶","红色","后面","花","画","坏","回来","回去","机场","机票","记得","间","教","教室","介绍","进","近","进来","进去","经常","酒店","就","咖啡","开始","开学","考","考试","可能","裤子","快","快乐","快要","篮球","累","离","里面","楼","路","路上","旅游","绿茶","绿色","慢","没意思","每","门","门口","门票","面","名","拿","那么","那样","奶茶","奶奶","男孩儿","鸟","女孩儿","旁边","跑","跑步","票","妻子","起来","前面","晴","球","让","肉","商场","上来","上面","上去","上网","身体","生日","时","事情","手","手表","书包","舒服","送","虽然","所以","疼","踢","题","条","跳舞","外国","外面","完","万","往","网上","忘","位","为什么","希望","洗","洗手间","下来","下面","下去","小孩儿","小时候","笑","姓","姓名","颜色","眼睛","药","药店","爷爷","一会儿","已经","一起","意思","阴","因为","游","游泳","有意思","有时","右","右边","鱼","远","运动","站","丈夫","这么","这样","着","正","周","准备","自己","走","走路","足球","最","左","左边"]);


const topicLabels = {
  greeting: "问好",
  study: "学习",
  weather: "天气",
  travel: "旅游",
  food: "饮食",
  shopping: "购物",
};

const topicThaiLabels = {
  greeting: "ทักทาย",
  study: "ศึกษา",
  weather: "อากาศ",
  travel: "เที่ยว",
  food: "อาหาร",
  shopping: "ซื้อของ",
};

const topicGloss = Object.fromEntries(
  Object.keys(topicLabels).map((topic) => [topic, `${topicLabels[topic]}（${topicThaiLabels[topic]}）`])
);

const openingQuestions = {
  greeting: {
    question: "你好！你叫什么名字？",
    thai: "คุณชื่ออะไร",
    gloss: "名字（ชื่อ）",
  },
  study: {
    question: "你今天学习中文了吗？",
    thai: "วันนี้คุณเรียนภาษาจีนหรือยัง",
    gloss: "学习（ศึกษา）",
  },
  weather: {
    question: "今天天气怎么样？",
    thai: "วันนี้อากาศเป็นอย่างไร",
    gloss: "天气（อากาศ）",
  },
  travel: {
    question: "你想去哪儿旅游？",
    thai: "คุณอยากไปเที่ยวที่ไหน",
    gloss: "旅游（เที่ยว）",
  },
  food: {
    question: "你喜欢吃什么？",
    thai: "คุณชอบกินอะไร",
    gloss: "吃（กิน）",
  },
  shopping: {
    question: "你想买什么？",
    thai: "คุณอยากซื้ออะไร",
    gloss: "买（ซื้อ）",
  },
};

const followUps = {
  greeting: [
    { question: "你是哪国人？", thai: "คุณเป็นคนประเทศอะไร", gloss: "哪国人（คนประเทศอะไร）" },
    { question: "你住在哪儿？", thai: "คุณอยู่ที่ไหน", gloss: "住（อยู่）" },
    { question: "你今天怎么样？", thai: "วันนี้คุณเป็นอย่างไร", gloss: "怎么样（เป็นอย่างไร）" },
    { question: "你今天高兴吗？", thai: "วันนี้คุณดีใจไหม", gloss: "高兴（ดีใจ）" },
    { question: "你家有几口人？", thai: "บ้านคุณมีกี่คน", gloss: "几口人（กี่คนในครอบครัว）" },
    { question: "你有中国朋友吗？", thai: "คุณมีเพื่อนคนจีนไหม", gloss: "朋友（เพื่อน）" },
    { question: "你现在在哪儿？", thai: "ตอนนี้คุณอยู่ที่ไหน", gloss: "现在（ตอนนี้）" },
    { question: "你今天忙不忙？", thai: "วันนี้คุณยุ่งไหม", gloss: "忙（ยุ่ง）" },
  ],
  study: [
    { question: "你几点学习中文？", thai: "คุณเรียนภาษาจีนกี่โมง", gloss: "几点（กี่โมง）" },
    { question: "你喜欢学习中文吗？", thai: "คุณชอบเรียนภาษาจีนไหม", gloss: "喜欢（ชอบ）" },
    { question: "你在哪儿学习中文？", thai: "คุณเรียนภาษาจีนที่ไหน", gloss: "哪儿（ที่ไหน）" },
  ],
  weather: [
    { question: "你喜欢热天吗？", thai: "คุณชอบอากาศร้อนไหม", gloss: "热（ร้อน）" },
    { question: "今天下雨了吗？", thai: "วันนี้ฝนตกไหม", gloss: "下雨（ฝนตก）" },
    { question: "你想喝水吗？", thai: "คุณอยากดื่มน้ำไหม", gloss: "喝水（ดื่มน้ำ）" },
    { question: "你喜欢冷天吗？", thai: "คุณชอบอากาศหนาวไหม", gloss: "冷（lěng）" },
    { question: "你喜欢晴天吗？", thai: "คุณชอบวันที่แดดออกไหม", gloss: "晴（qíng）" },
  ],
  travel: [
    { question: "你想和谁去？", thai: "คุณอยากไปกับใคร", gloss: "谁（ใคร）" },
    { question: "你什么时候去？", thai: "คุณจะไปเมื่อไหร่", gloss: "什么时候（เมื่อไหร่）" },
    { question: "你喜欢坐飞机吗？", thai: "คุณชอบนั่งเครื่องบินไหม", gloss: "飞机（เครื่องบิน）" },
  ],
  food: [
    { question: "你每天吃米饭吗？", thai: "คุณกินข้าวทุกวันไหม", gloss: "米饭（ข้าว）" },
    { question: "你喜欢喝茶吗？", thai: "คุณชอบดื่มชาไหม", gloss: "茶（ชา）" },
    { question: "你今天吃什么了？", thai: "วันนี้คุณกินอะไรแล้ว", gloss: "什么（อะไร）" },
  ],
  shopping: [
    { question: "这个多少钱？", thai: "อันนี้ราคาเท่าไหร่", gloss: "多少钱（ราคาเท่าไหร่）" },
    { question: "你在哪儿买东西？", thai: "คุณซื้อของที่ไหน", gloss: "买东西（ซื้อของ）" },
    { question: "你想买几个？", thai: "คุณอยากซื้อกี่อัน", gloss: "几个（กี่อัน）" },
  ],
};

const vocabBank = {
  名字: { meaning: "ชื่อ", example: "我的名字是安娜。" },
  学习: { meaning: "ศึกษา", example: "我学习中文。" },
  天气: { meaning: "อากาศ", example: "今天天气很好。" },
  旅游: { meaning: "เที่ยว", example: "我想去中国旅游。" },
  苹果: { meaning: "แอปเปิล", example: "我要买苹果。" },
  牛奶: { meaning: "นม", example: "我还要牛奶。" },
  米饭: { meaning: "ข้าว", example: "我喜欢吃米饭。" },
  香蕉: { meaning: "กล้วย", example: "我想吃香蕉。" },
  水果: { meaning: "ผลไม้", example: "我要买水果。" },
  超市: { meaning: "ซูเปอร์มาร์เก็ต", example: "我去超市买水果。" },
  商店: { meaning: "ร้านค้า", example: "我在商店买东西。" },
  多少: { meaning: "เท่าไหร่ / กี่", example: "这个多少钱？" },
  忙: { meaning: "ยุ่ง", example: "我今天很忙。" },
  高兴: { meaning: "ดีใจ", example: "我今天很高兴。" },
  明天: { meaning: "พรุ่งนี้", example: "我明天去学校。" },
  今天: { meaning: "วันนี้", example: "我今天学习中文。" },
  住: { meaning: "อยู่ / พัก", example: "我住在曼谷。" },
  哪国人: { meaning: "คนประเทศอะไร", example: "你是哪国人？" },
  几口人: { meaning: "กี่คนในครอบครัว", example: "你家有几口人？" },
  朋友: { meaning: "เพื่อน", example: "我有中国朋友。" },
  学校: { meaning: "โรงเรียน", example: "我在学校学习中文。" },
  中文: { meaning: "ภาษาจีน", example: "我喜欢学习中文。" },
  同学: { meaning: "เพื่อนร่วมชั้น", example: "他是我的同学。" },
  认识: { meaning: "รู้จัก", example: "我认识小明。" },
  出门: { meaning: "ออกจากบ้าน", example: "我今天出门。" },
  经常: { meaning: "บ่อย", example: "我经常见朋友。" },
  一起: { meaning: "ด้วยกัน", example: "我们一起学习。" },
  喝水: { meaning: "ดื่มน้ำ", example: "我想喝水。" },
  点: { meaning: "โมง", example: "我八点去学校。" },
  个: { meaning: "ลักษณนามทั่วไป", example: "我要买三个苹果。" },
  钱: { meaning: "เงิน", example: "给你钱。" },
  元: { meaning: "หยวน", example: "这个牛奶5元一瓶。" },
  茶: { meaning: "ชา", example: "我喜欢喝茶。" },
  绿茶: { meaning: "ชาเขียว", example: "我喜欢喝绿茶。" },
  红茶: { meaning: "ชาดำ / ชาแดง", example: "我喜欢喝红茶。" },
  喜欢: { meaning: "ชอบ", example: "我喜欢喝茶。" },
  想: { meaning: "อยาก", example: "我想买水果。" },
  颜色: { meaning: "สี", example: "这个颜色是白色。" },
  白色: { meaning: "สีขาว", example: "我要白色的牛奶。" },
  上面: { meaning: "ด้านบน", example: "我要上面的牛奶。" },
};

const wordHelpBank = {
  名字: { pinyin: "míng zi", simple: "人叫什么。", example: "我的名字是安娜。" },
  学习: { pinyin: "xué xí", simple: "学东西。", example: "我学习中文。" },
  天气: { pinyin: "tiān qì", simple: "天热不热、冷不冷、下不下雨。", example: "今天天气很好。" },
  旅游: { pinyin: "lǚ yóu", simple: "去别的地方玩。", example: "我想去中国旅游。" },
  苹果: { pinyin: "píng guǒ", simple: "一种水果。", example: "我喜欢吃苹果。" },
  牛奶: { pinyin: "niú nǎi", simple: "可以喝的奶。", example: "我喝牛奶。" },
  米饭: { pinyin: "mǐ fàn", simple: "吃的饭。", example: "我喜欢吃米饭。" },
  香蕉: { pinyin: "xiāng jiāo", simple: "一种水果。", example: "我想吃香蕉。" },
  水果: { pinyin: "shuǐ guǒ", simple: "苹果是水果。", example: "我要买水果。" },
  超市: { pinyin: "chāo shì", simple: "可以买很多东西的地方。", example: "我去超市买水果。" },
  商店: { pinyin: "shāng diàn", simple: "买东西的地方。", example: "我在商店买东西。" },
  多少: { pinyin: "duō shao", simple: "问钱或数量。", example: "这个多少钱？" },
  忙: { pinyin: "máng", simple: "有很多事要做。", example: "我今天很忙。" },
  高兴: { pinyin: "gāo xìng", simple: "心里很好，很开心。", example: "我今天很高兴。" },
  明天: { pinyin: "míng tiān", simple: "今天后面的一天。", example: "我明天去学校。" },
  今天: { pinyin: "jīn tiān", simple: "现在这一天。", example: "我今天学习中文。" },
  住: { pinyin: "zhù", simple: "人在一个地方生活。", example: "我住在曼谷。" },
  哪国人: { pinyin: "nǎ guó rén", simple: "问你是哪个国家的人。", example: "你是哪国人？" },
  几口人: { pinyin: "jǐ kǒu rén", simple: "问家里有多少人。", example: "你家有几口人？" },
  朋友: { pinyin: "péng you", simple: "你认识、喜欢一起说话的人。", example: "我有中国朋友。" },
  学校: { pinyin: "xué xiào", simple: "学生学习的地方。", example: "我在学校学习中文。" },
  中文: { pinyin: "zhōng wén", simple: "中国的语言。", example: "我喜欢学习中文。" },
  同学: { pinyin: "tóng xué", simple: "和你一起学习的人。", example: "他是我的同学。" },
  认识: { pinyin: "rèn shi", simple: "知道这个人，见过这个人。", example: "我认识小明。" },
  出门: { pinyin: "chū mén", simple: "从家里出去。", example: "我今天出门。" },
  经常: { pinyin: "jīng cháng", simple: "很多时候都这样。", example: "我经常见朋友。" },
  一起: { pinyin: "yì qǐ", simple: "两个人或几个人做一样的事。", example: "我们一起学习。" },
  喝水: { pinyin: "hē shuǐ", simple: "喝一杯水。", example: "我想喝水。" },
  点: { pinyin: "diǎn", simple: "说时间用。", example: "我八点去学校。" },
  个: { pinyin: "gè", simple: "常用的量词。", example: "我要买三个苹果。" },
  钱: { pinyin: "qián", simple: "买东西用的钱。", example: "给你钱。" },
  元: { pinyin: "yuán", simple: "中国的钱的单位。", example: "这个牛奶5元一瓶。" },
  茶: { pinyin: "chá", simple: "一种可以喝的东西。", example: "我喜欢喝茶。" },
  绿茶: { pinyin: "lǜ chá", simple: "一种茶。颜色是绿色。", example: "我喜欢喝绿茶。" },
  红茶: { pinyin: "hóng chá", simple: "一种茶。", example: "我喜欢喝红茶。" },
  喜欢: { pinyin: "xǐ huan", simple: "觉得好，想要。", example: "我喜欢喝茶。" },
  想: { pinyin: "xiǎng", simple: "心里要做一件事。", example: "我想买水果。" },
  颜色: { pinyin: "yán sè", simple: "红色、白色、黑色都是颜色。", example: "你喜欢什么颜色？" },
  白色: { pinyin: "bái sè", simple: "像牛奶一样的颜色。", example: "我要白色的牛奶。" },
  上面: { pinyin: "shàng mian", simple: "在高的地方。", example: "牛奶在上面。" },
  下面: { pinyin: "xià mian", simple: "在低的地方。", example: "书在下面。" },
  左边: { pinyin: "zuǒ bian", simple: "左手这一边。", example: "商店在左边。" },
  右边: { pinyin: "yòu bian", simple: "右手这一边。", example: "学校在右边。" },
  哪儿: { pinyin: "nǎr", simple: "问地方。", example: "你住在哪儿？" },
  什么时候: { pinyin: "shén me shí hou", simple: "问时间。", example: "你什么时候去？" },
  几点: { pinyin: "jǐ diǎn", simple: "问时间，几点钟。", example: "你几点去学校？" },
  怎么样: { pinyin: "zěn me yàng", simple: "问好不好。", example: "今天天气怎么样？" },
  买东西: { pinyin: "mǎi dōng xi", simple: "去商店买要用的东西。", example: "我去商店买东西。" },
  下雨: { pinyin: "xià yǔ", simple: "天上有雨下来。", example: "今天下雨了。" },
  热: { pinyin: "rè", simple: "天气很高温，不冷。", example: "今天很热。" },
  冷: { pinyin: "lěng", simple: "天气不热。", example: "今天很冷。" },
};

const state = loadState();
let currentTopic = state.currentTopic || "greeting";
let lastQuestionIndex = state.lastQuestionIndex || {};
let speechEnabled = state.speechEnabled !== false;
let recognition = null;
let isListening = false;
let listenDeadline = 0;
let listenTimer = null;
let recognitionFinalText = "";
let recognitionInterimText = "";
let fileContext = "";
let preferredChineseVoice = null;

const chatLog = document.querySelector("#chatLog");
const chatForm = document.querySelector("#chatForm");
const studentInput = document.querySelector("#studentInput");
const listenButton = document.querySelector("#listenButton");
const speakToggle = document.querySelector("#speakToggle");
const voiceStatus = document.querySelector("#voiceStatus");
const memoryStatus = document.querySelector("#memoryStatus");
const studentName = document.querySelector("#studentName");
const recognitionLang = document.querySelector("#recognitionLang");
const saveProfile = document.querySelector("#saveProfile");
const newConversation = document.querySelector("#newConversation");
const vocabList = document.querySelector("#vocabList");
const clearVocab = document.querySelector("#clearVocab");
const fileInput = document.querySelector("#fileInput");
const fileSummary = document.querySelector("#fileSummary");
const searchQuery = document.querySelector("#searchQuery");
const searchButton = document.querySelector("#searchButton");
const searchOutput = document.querySelector("#searchOutput");

bootstrap();

function bootstrap() {
  const savedName = state.profile.name || "";
  state.profile.name = sanitizeName(savedName);
  state.practiceScenario = state.practiceScenario || { type: null, step: null };
  state.askedQuestions = Array.isArray(state.askedQuestions) ? state.askedQuestions : [];
  if (savedName !== state.profile.name) saveState();
  studentName.value = state.profile.name;
  recognitionLang.value = state.profile.recognitionLang || "zh-CN";
  updateTopicButtons();
  updateVoiceStatus();
  renderVocab();
  hydrateMessages();
  rememberQuestionsFromHistory();

  if (!state.messages.length) {
    const start = openingQuestions[currentTopic];
    teacherSay(`你好！我是${COACH_NAME}。${start.question}\n${hintLine(start)}`);
  }

  initNaturalVoice();

  document.querySelectorAll(".topic-button").forEach((button) => {
    button.addEventListener("click", () => {
      currentTopic = button.dataset.topic;
      state.currentTopic = currentTopic;
      saveState();
      updateTopicButtons();
      const start = openingQuestions[currentTopic];
      teacherSay(`好，我们练习${topicGloss[currentTopic]}。${start.question}\n${hintLine(start)}`);
    });
  });

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = studentInput.value.trim();
    if (!text) return;
    studentInput.value = "";
    addMessage("student", text);
    const reply = buildReply(text);
    teacherSay(reply);
  });

  listenButton.addEventListener("click", toggleListening);
  speakToggle.addEventListener("click", () => {
    speechEnabled = !speechEnabled;
    state.speechEnabled = speechEnabled;
    saveState();
    updateVoiceStatus();
  });

  saveProfile.addEventListener("click", () => {
    state.profile.name = sanitizeName(studentName.value);
    studentName.value = state.profile.name;
    state.profile.recognitionLang = recognitionLang.value;
    saveState();
    memoryStatus.textContent = "记忆已保存 · บันทึกแล้ว";
    setTimeout(() => {
      memoryStatus.textContent = "记忆已开启 · เปิดความจำ";
    }, 1600);
  });

  newConversation.addEventListener("click", startNewConversation);

  clearVocab.addEventListener("click", () => {
    state.vocab = [];
    saveState();
    renderVocab();
  });

  fileInput.addEventListener("change", readPracticeFile);
  searchButton.addEventListener("click", runSearch);
  searchQuery.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runSearch();
    }
  });
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      profile: {},
      vocab: [],
      messages: [],
      currentTopic: "greeting",
      lastQuestionIndex: {},
      askedQuestions: [],
      speechEnabled: true,
      ...saved,
    };
  } catch {
    return {
      profile: {},
      vocab: [],
      messages: [],
      currentTopic: "greeting",
      lastQuestionIndex: {},
      askedQuestions: [],
      speechEnabled: true,
    };
  }
}

function saveState() {
  state.currentTopic = currentTopic;
  state.lastQuestionIndex = lastQuestionIndex;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function startNewConversation() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (isListening && recognition) {
    listenDeadline = 0;
    try {
      recognition.stop();
    } catch {
      // The page is about to reload, so there is no recovery work here.
    }
  }

  const freshState = {
    profile: { ...state.profile, recognitionLang: recognitionLang.value },
    vocab: Array.isArray(state.vocab) ? state.vocab : [],
    messages: [],
    currentTopic: "greeting",
    lastQuestionIndex: {},
    askedQuestions: [],
    speechEnabled,
    practiceScenario: { type: null, step: null },
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
  const url = new URL(window.location.href);
  url.searchParams.set("new", String(Date.now()));
  window.location.href = url.toString();
}

function hydrateMessages() {
  state.messages.forEach((message) => renderMessage(message.role, message.text));
}

function rememberQuestionsFromHistory() {
  (state.messages || [])
    .filter((message) => message.role === "teacher")
    .forEach((message) => rememberQuestionsFromText(message.text));
}

function addMessage(role, text) {
  state.messages.push({ role, text, time: Date.now() });
  if (state.messages.length > 80) {
    state.messages = state.messages.slice(-80);
  }
  renderMessage(role, text);
  saveState();
}

function renderMessage(role, text) {
  const row = document.createElement("div");
  row.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "teacher" ? "师" : "你";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.append(...formatMessage(text));

  row.append(avatar, bubble);
  chatLog.append(row);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function formatMessage(text) {
  const fragment = document.createDocumentFragment();
  const parts = text.split("\n");
  parts.forEach((part, index) => {
    if (index > 0) fragment.append(document.createElement("br"));
    if (part === "[[MILK_SHELF]]") {
      fragment.append(createMilkShelf());
      return;
    }
    if (part.startsWith("泰语提示：") || part.startsWith("词语提示：")) {
      const hint = document.createElement("span");
      hint.className = "thai-hint";
      hint.textContent = part;
      fragment.append(hint);
    } else {
      fragment.append(document.createTextNode(part));
    }
  });
  return [fragment];
}

function teacherSay(text) {
  const finalText = finalizeTeacherOutput(text);
  rememberQuestionsFromText(finalText);
  addMessage("teacher", finalText);
  if (speechEnabled) {
    speakChinese(finalText);
  }
}

function questionKey(question) {
  return String(question || "")
    .replace(/^我：/, "")
    .replace(/[？?。！!，,：:“”"、\s]/g, "")
    .trim();
}

function questionPatternKey(question) {
  return questionKey(question)
    .replace(/今天|现在|明天|昨天/g, "")
    .replace(/几(个|点|口人)?|多少|什么|哪儿|哪里|什么时候|谁|为什么|怎么样/g, "Q")
    .replace(/(红茶|绿茶|茶|水|米饭|面条|水果|苹果|牛奶|天气|中文|学校|朋友|同学|家|中国|泰国)/g, "X");
}

function rememberQuestion(question) {
  const key = questionKey(question);
  if (!key) return;
  state.askedQuestions = Array.isArray(state.askedQuestions) ? state.askedQuestions : [];
  if (!state.askedQuestions.includes(key)) {
    state.askedQuestions.push(key);
  }
  const patternKey = `pattern:${questionPatternKey(question)}`;
  if (!state.askedQuestions.includes(patternKey)) {
    state.askedQuestions.push(patternKey);
  }
  if (state.askedQuestions.length > 160) {
    state.askedQuestions = state.askedQuestions.slice(-160);
  }
  saveState();
}

function rememberQuestionsFromText(text) {
  String(text || "")
    .split("\n")
    .filter((line) => !line.startsWith("泰语提示：") && !line.startsWith("词语提示：") && line !== "[[MILK_SHELF]]")
    .forEach((line) => {
      const matches = line.match(/[^。！？?]*[？?]/g) || [];
      matches.forEach((question) => rememberQuestion(question));
    });
}

function hasAsked(question) {
  const key = questionKey(question);
  const patternKey = `pattern:${questionPatternKey(question)}`;
  return (
    !!key &&
    Array.isArray(state.askedQuestions) &&
    (state.askedQuestions.includes(key) || state.askedQuestions.includes(patternKey))
  );
}

function finalizeTeacherOutput(text) {
  const simplified = simplifyForHSK12(text);
  state.lastHskCheck = scanHSK12Words(simplified);
  return simplified;
}

function simplifyForHSK12(text) {
  return text
    .replace(/一遍/g, "一次")
    .replace(/或者/g, "也可以")
    .replace(/进步很好/g, "学得很好")
    .replace(/说得不错/g, "说得好")
    .replace(/很棒，继续/g, "很好，我们再说")
    .replace(/很自然/g, "很好")
    .replace(/清楚/g, "好")
    .replace(/顾客/g, "买东西的人")
    .replace(/店员/g, "商店的人")
    .replace(/现金/g, "钱")
    .replace(/一斤/g, "")
    .replace(/斤/g, "")
    .replace(/大小/g, "大的小的")
    .replace(/位置/g, "上面下面左边右边")
    .replace(/货架/g, "这里");
}

function scanHSK12Words(text) {
  const words = [];
  const source = text
    .split("\n")
    .filter((line) => !line.startsWith("泰语提示：") && !line.startsWith("词语提示：") && line !== "[[MILK_SHELF]]")
    .join("");
  const blocks = source.match(/[\u4e00-\u9fff]+/g) || [];
  const sorted = Array.from(HSK12_WORDS).sort((a, b) => b.length - a.length);
  blocks.forEach((block) => {
    sorted.forEach((word) => {
      if (block.includes(word) && !words.includes(word)) {
        words.push(word);
      }
    });
  });
  return { checkedAt: new Date().toISOString(), words };
}

function createMilkShelf() {
  const shelf = document.createElement("div");
  shelf.className = "milk-shelf";
  shelf.setAttribute("aria-label", "牛奶选择");

  const items = [
    { pos: "上面左边", color: "蓝色", size: "大", className: "blue large" },
    { pos: "上面中间", color: "白色", size: "小", className: "white small target" },
    { pos: "上面右边", color: "红色", size: "大", className: "red large" },
    { pos: "下面左边", color: "绿色", size: "小", className: "green small" },
    { pos: "下面中间", color: "白色", size: "大", className: "white large" },
    { pos: "下面右边", color: "黑色", size: "小", className: "black small" },
  ];

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = `milk-card ${item.className}`;
    card.innerHTML = `<span>${item.pos}</span><strong>牛奶</strong><small>${item.color} · ${item.size}</small>`;
    shelf.append(card);
  });

  return shelf;
}

function buildReply(rawText) {
  const text = normalizeText(rawText);
  rememberFromText(text);

  const shoppingScenario = detectShoppingPractice(text);
  if (shoppingScenario) {
    return startShoppingScenario(shoppingScenario);
  }

  if (isShoppingScenarioActive()) {
    return handleShoppingScenario(text);
  }

  if (isStudentQuestion(rawText, text)) {
    const topic = inferTopic(text) || currentTopic;
    currentTopic = topic;
    state.currentTopic = currentTopic;
    updateTopicButtons();
    addVocabForText(text);
    const answer = answerStudentQuestion(rawText, text, topic);
    const targets = extractMeaningTargets(rawText, text);
    const follow = targets.length ? followAfterMeaningQuestion(targets[0], topic, text) : followAfterStudentQuestion(rawText, text, topic);
    return `${answer}\n${follow.question}\n${hintLine(follow)}`;
  }

  if (hasThai(text)) {
    const taught = teachThaiText(text);
    addVocabForTopic(currentTopic);
    const follow = nextQuestion(currentTopic, text);
    return `没关系。你可以用中文说：“${taught}”。请你再说一遍：${taught}。\n${follow.question}\n${hintLine(follow)}`;
  }

  const correction = findCorrection(text);
  const topic = inferTopic(text) || currentTopic;
  currentTopic = topic;
  state.currentTopic = currentTopic;
  updateTopicButtons();
  addVocabForText(text);

  const follow = nextQuestion(topic, text);
  if (correction && correction.correct !== text) {
    return `${encouragement(text)}我懂你的意思。可以说：“${correction.correct}”。请你再说一遍：${correction.correct}。\n${follow.question}\n${hintLine(follow)}`;
  }

  return `${positiveReply(text)}\n${follow.question}\n${hintLine(follow)}`;
}

function normalizeText(text) {
  return text.replace(/\s+/g, "").replace(/[？?。！!，,]/g, "");
}

function hasThai(text) {
  return /[\u0E00-\u0E7F]/.test(text);
}

function getLastTeacherText() {
  const messages = Array.isArray(state.messages) ? state.messages : [];
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index].role === "teacher") return messages[index].text || "";
  }
  return "";
}

function getRecentDialogContext(limit = 6) {
  const messages = Array.isArray(state.messages) ? state.messages : [];
  return messages.slice(-limit).map((message) => ({
    role: message.role,
    text: normalizeText(message.text || ""),
  }));
}

function splitStudentUtterance(rawText, text) {
  const rawParts = String(rawText || "")
    .split(/[？?。！!，,、；;]/)
    .map((part) => normalizeText(part))
    .filter(Boolean);
  const compact = text || normalizeText(rawText);
  const parts = rawParts.length ? rawParts : [compact];
  return {
    parts,
    statements: parts.filter((part) => /^(我|我们)/.test(part) && !/[吗呢什么哪谁几多少怎么为什么]/.test(part)),
    questions: parts.filter((part) => /[你您老师].*(吗|呢|什么|哪|谁|几|多少|怎么|为什么|喜欢|想|有|是|叫|会|可以)/.test(part)),
    compact,
  };
}

function studentContext(rawText, text) {
  const utterance = splitStudentUtterance(rawText, text);
  return {
    ...utterance,
    recent: getRecentDialogContext(),
    saysLikesTea: /我喜欢喝茶/.test(utterance.compact),
    asksTeacherTea: /你.*喜欢.*喝.*什么茶|你.*喝.*什么茶|什么茶/.test(utterance.compact),
    asksTeacherDrink: /你.*喜欢.*喝.*什么|你.*喝什么/.test(utterance.compact),
  };
}

function lastHintWord() {
  const last = getLastTeacherText();
  const hint = last.match(/词语提示：\s*([\u4e00-\u9fa5]{1,8})（/);
  if (hint) return hint[1];
  const questions = last.match(/([^。！？?]*[？?])/g) || [];
  const question = questions.length ? questions[questions.length - 1] : "";
  const words = Object.keys(vocabBank).sort((a, b) => b.length - a.length);
  return words.find((word) => question.includes(word)) || "";
}

function cleanQuestionTarget(value) {
  return String(value || "")
    .replace(/[“”"']/g, "")
    .replace(/^(请问|老师|您|你|这个|那个|这|那|词语|生词)/, "")
    .replace(/^(我|我们)/, "")
    .replace(/^(的|是)/, "")
    .replace(/(这个|那个|这|那)$/, "")
    .trim();
}

function hasComprehensionTrouble(rawText, text) {
  return /(是什么意思|什么意思|听不懂|不懂|不知道|不知是|不会|不明白|หมายความ|แปลว่า|ไม่เข้าใจ)/.test(`${rawText}${text}`);
}

function splitMeaningTargets(target) {
  const cleaned = cleanQuestionTarget(target);
  if (!cleaned) return [];
  const knownWords = Object.keys(wordHelpBank)
    .filter((word) => cleaned.includes(word))
    .sort((a, b) => cleaned.indexOf(a) - cleaned.indexOf(b));
  if (knownWords.length) return knownWords;
  return cleaned
    .split(/和|还有|、|，|,|\/|\s+/)
    .map(cleanQuestionTarget)
    .filter(Boolean);
}

function extractMeaningTargets(rawText, text) {
  const compact = text || normalizeText(rawText);
  if (/^(这|这个|那|那个)?(是)?什么意思$/.test(compact)) {
    const lastWord = lastHintWord();
    return lastWord ? [lastWord] : [];
  }
  const patterns = [
    /^(.{1,10}?)(?:是)?什么意思$/,
    /^(.{1,10}?)是什么$/,
    /^什么是(.{1,10})$/,
    /^(.{1,10}?)是泰语$/,
    /^(.{1,10})泰语怎么说$/,
  ];
  for (const pattern of patterns) {
    const match = compact.match(pattern);
    if (match) {
      const target = cleanQuestionTarget(match[1] || match[3]);
      if (target && target !== "什么") return splitMeaningTargets(target);
    }
  }
  if (hasComprehensionTrouble(rawText, compact)) {
    const directTarget = compact
      .replace(/是什么意思|什么意思|听不懂|不懂|不知道|不知是|不会|不明白/g, "")
      .replace(/^(请问|老师|我|我们|这个|那个|这|那)/, "");
    const targets = splitMeaningTargets(directTarget);
    if (targets.length) return targets;
    const lastWord = lastHintWord();
    return lastWord ? [lastWord] : [];
  }
  if (/หมายความ|แปลว่า|ไม่เข้าใจ/.test(rawText)) {
    const lastWord = lastHintWord();
    return lastWord ? [lastWord] : [];
  }
  return [];
}

function extractMeaningTarget(rawText, text) {
  return extractMeaningTargets(rawText, text)[0] || "";
}

function findHelpWord(target) {
  const cleaned = cleanQuestionTarget(target);
  if (!cleaned) return "";
  return (
    Object.keys(wordHelpBank)
      .sort((a, b) => b.length - a.length)
      .find((word) => cleaned.includes(word) || word.includes(cleaned)) || ""
  );
}

function pinyinForWord(word) {
  return wordHelpBank[word]?.pinyin || "";
}

function lastTeacherQuestionForWord(word) {
  const last = getLastTeacherText();
  const questions = last
    .split("\n")
    .filter((line) => !line.startsWith("泰语提示：") && !line.startsWith("词语提示：") && line !== "[[MILK_SHELF]]")
    .join(" ")
    .match(/[^。！？?]*[？?]/g) || [];
  const matched = questions.find((question) => question.includes(word));
  return (matched || questions[questions.length - 1] || "").replace(/^我：/, "").trim();
}

function lastThaiHint() {
  const match = getLastTeacherText().match(/泰语提示：([^\n]+)/);
  return match ? match[1].trim() : "";
}

function contextQuestionAfterWord(word, topic, text) {
  const last = getLastTeacherText();
  const person = personPronoun(`${last}${text}`);
  const context = `${last}${text}`;
  const items = {
    出门: /今天/.test(context)
      ? { question: "你今天想几点出门？", thai: "วันนี้คุณอยากออกจากบ้านกี่โมง", gloss: "出门（chū mén）" }
      : { question: "你想什么时候出门？", thai: "คุณอยากออกจากบ้านเมื่อไหร่", gloss: "出门（chū mén）" },
    经常: { question: `你经常在哪儿见${person}？`, thai: "คุณเจอเขา/เธอบ่อยที่ไหน", gloss: "经常（jīng cháng）" },
    一起: { question: "你们几点一起学习？", thai: "พวกคุณเรียนด้วยกันกี่โมง", gloss: "一起（yì qǐ）" },
    喝水: { question: "你现在想喝水吗？", thai: "ตอนนี้คุณอยากดื่มน้ำไหม", gloss: "喝水（hē shuǐ）" },
    同学: { question: "你的同学叫什么名字？", thai: "เพื่อนร่วมชั้นของคุณชื่ออะไร", gloss: "同学（tóng xué）" },
    认识: { question: `你在哪儿认识${person}？`, thai: "คุณรู้จักเขา/เธอที่ไหน", gloss: "认识（rèn shi）" },
    忙: { question: "你今天为什么忙？", thai: "วันนี้คุณยุ่งเพราะอะไร", gloss: "忙（máng）" },
    高兴: { question: "你今天为什么高兴？", thai: "วันนี้คุณดีใจเพราะอะไร", gloss: "高兴（gāo xìng）" },
    学习: { question: "你几点学习中文？", thai: "คุณเรียนภาษาจีนกี่โมง", gloss: "学习（xué xí）" },
    中文: { question: "你喜欢学习中文吗？", thai: "คุณชอบเรียนภาษาจีนไหม", gloss: "中文（zhōng wén）" },
    朋友: { question: "你朋友叫什么名字？", thai: "เพื่อนของคุณชื่ออะไร", gloss: "朋友（péng you）" },
    天气: { question: "你喜欢今天的天气吗？", thai: "คุณชอบอากาศวันนี้ไหม", gloss: "天气（tiān qì）" },
    旅游: { question: "你想和谁去旅游？", thai: "คุณอยากไปเที่ยวกับใคร", gloss: "旅游（lǚ yóu）" },
    买东西: { question: "你想在哪儿买东西？", thai: "คุณอยากซื้อของที่ไหน", gloss: "买东西（mǎi dōng xi）" },
  };

  if (items[word]) return items[word];
  if (/点|几点/.test(word)) return { question: "你想几点去？", thai: "คุณอยากไปกี่โมง", gloss: "几点（jǐ diǎn）" };
  if (/哪儿|哪里/.test(word)) return { question: "你想去哪儿？", thai: "คุณอยากไปที่ไหน", gloss: "哪儿（nǎr）" };
  if (/什么时候/.test(word)) return { question: "你想什么时候去？", thai: "คุณอยากไปเมื่อไหร่", gloss: "什么时候（shén me shí hou）" };
  return null;
}

function followAfterMeaningQuestion(target, topic, text) {
  const word = findHelpWord(target) || target;
  const related = contextQuestionAfterWord(word, topic, text);
  if (related && !hasAsked(related.question)) return related;

  const lastQuestion = lastTeacherQuestionForWord(word);
  if (lastQuestion) {
    return {
      question: lastQuestion,
      thai: lastThaiHint() || "ลองตอบคำถามนี้",
      gloss: `${word}${pinyinForWord(word) ? `（${pinyinForWord(word)}）` : ""}`,
    };
  }
  if (word === "出门") {
    return { question: "你今天想出门吗？", thai: "วันนี้คุณอยากออกไปข้างนอกไหม", gloss: "出门（chū mén）" };
  }
  return nextQuestion(topic, text);
}

function answerMeaningQuestion(rawText, text, prefix = "") {
  const targets = extractMeaningTargets(rawText, text);
  if (!targets.length) return "";
  const lines = [];

  targets.slice(0, 2).forEach((target) => {
    const word = findHelpWord(target);
    if (word && wordHelpBank[word]) {
      const help = wordHelpBank[word];
      addVocab(word);
      lines.push(`“${word}”（${help.pinyin}）：${help.simple}`);
      lines.push(`例句：${help.example}`);
      if (vocabBank[word]?.meaning) {
        lines.push(`泰语提示：${word}（${vocabBank[word].meaning}）`);
      }
      return;
    }

    const simpleWord = cleanQuestionTarget(target).slice(0, 8);
    if (simpleWord) {
      lines.push(`“${simpleWord}”：这个词现在有点难。我们先换简单说法。`);
      lines.push(`你可以问：“${simpleWord}是什么意思？”`);
    }
  });

  if (lines.length) {
    return `${prefix}${lines.join("\n")}`;
  }

  return "";
}

function answerFollowBackQuestion(prefix, topic) {
  const last = getLastTeacherText();
  if (/忙/.test(last)) return `${prefix}我今天不忙。我在和你练中文。`;
  if (/高兴|怎么样/.test(last)) return `${prefix}我今天很高兴，谢谢你。`;
  if (/喜欢.*学习中文|中文/.test(last)) return `${prefix}我喜欢中文，也喜欢教中文。`;
  if (/吃|喝|米饭|茶/.test(last)) return `${prefix}我喜欢吃米饭，也喜欢喝茶。`;
  if (/住|哪儿|哪里/.test(last)) return `${prefix}我在这个网页里，和你一起练中文。`;
  if (/哪国人/.test(last)) return `${prefix}我是中文老师。我会说中文。`;
  return `${prefix}${topicAnswer(topic)}`;
}

function isStudentQuestion(rawText, text) {
  const raw = rawText.trim();
  if (hasThai(raw) && /ไหม|อะไร|ที่ไหน|เมื่อไหร่|กี่|ใคร|ชื่อ|หรือ/.test(raw)) return true;
  if (hasComprehensionTrouble(rawText, text)) return true;
  if (extractMeaningTarget(rawText, text)) return true;
  if (/^(你呢|老师呢|您呢|那你呢|那老师呢)$/.test(text)) return true;
  if (/^(请问|老师|您|你|语宙|五口人).*(怎么说|怎么读|怎么写|什么意思|意思|为什么)/.test(text)) return true;
  if (/[?？吗呢]$/.test(raw) && !/^(我|我们)/.test(text) && /(什么|哪|谁|几|多少|怎么|为什么|喜欢|想|有|是|叫|会|可以|忙|高兴|热|冷|下雨)/.test(text)) return true;
  if (!/[?？吗呢]$/.test(raw) && !/(老师|你|您|智能体|五口人).*(什么|哪儿|哪里|谁|几|多少|怎么样|喜欢|想|有|是|叫|会|可以)/.test(text)) {
    return false;
  }
  if (/^(老师|你|您|智能体|五口人|语宙|“语”宙)/.test(text)) return true;
  return /(老师|你|您).*(吗|呢|什么|哪儿|哪里|谁|几|多少|怎么样|喜欢不喜欢|想不想|有没有|是不是|叫什么|会不会|可以不可以)/.test(text);
}

function answerStudentQuestion(rawText, text, topic) {
  const thai = hasThai(rawText);
  const context = studentContext(rawText, text);
  const chineseQuestion = chineseQuestionForThai(rawText);
  const intro = thai && chineseQuestion ? `你可以用中文问：“${chineseQuestion}”。` : "";
  const naturalQuestion = questionCorrection(text);
  const correction = naturalQuestion ? `更自然可以问：“${naturalQuestion}”。` : "";
  const prefix = [intro, correction].filter(Boolean).join("");
  const meaningAnswer = answerMeaningQuestion(rawText, text, prefix);
  if (meaningAnswer) return meaningAnswer;

  if (/^(你呢|老师呢|您呢|那你呢|那老师呢)$/.test(text)) {
    return answerFollowBackQuestion(prefix, topic);
  }

  if (/叫什么|名字|ชื่อ/.test(text) || /ชื่อ/.test(rawText)) {
    return `${prefix}我叫${COACH_NAME}。`;
  }
  if (/哪国人|中国人|泰国人|ประเทศ/.test(text) || /ประเทศ/.test(rawText)) {
    return `${prefix}我是中文老师。我会说中文。`;
  }
  if (/几岁|多大|อายุ/.test(text) || /อายุ/.test(rawText)) {
    return `${prefix}我是智能老师，没有年龄。`;
  }
  if (/忙/.test(text) && /你|老师|您|吗|呢/.test(text)) {
    return `${prefix}我今天不忙。我在和你练中文。`;
  }
  if (/你.*怎么样|好吗|เหนื่อย|สบายดี/.test(text) || /สบายดี/.test(rawText)) {
    return `${prefix}我很好，谢谢你。`;
  }
  if (/你.*在哪|你住|ที่ไหน/.test(text) || /ที่ไหน/.test(rawText)) {
    return `${prefix}我在这个网页里，和你一起练中文。`;
  }
  if (/中文.*怎么说|怎么说|หมายความ|แปล/.test(text) || /ภาษาจีน/.test(rawText)) {
    const taught = teachThaiText(rawText);
    return `${prefix}这个可以简单说：“${taught}”。`;
  }
  if (context.asksTeacherTea) {
    const ack = context.saysLikesTea ? "你喜欢喝茶，我知道了。" : "";
    return `${prefix}${ack}我喜欢喝绿茶，也喜欢喝红茶。`;
  }
  if (context.asksTeacherDrink) {
    return `${prefix}我喜欢喝茶，也喜欢喝水。`;
  }
  if (/喜欢.*吃|吃什么|喝什么|อาหาร|กิน|ดื่ม/.test(text) || /กิน|ดื่ม|อาหาร/.test(rawText)) {
    return `${prefix}我喜欢吃米饭，也喜欢喝茶。`;
  }
  if (/喜欢|ชอบ/.test(text) || /ชอบ/.test(rawText)) {
    return `${prefix}我喜欢教中文，也喜欢和学生聊天。`;
  }
  if (/天气|热|冷|下雨|อากาศ|ร้อน|ฝน/.test(text) || /อากาศ|ร้อน|ฝน/.test(rawText)) {
    return `${prefix}今天可以说：“天气很好”。`;
  }
  if (/旅游|去哪儿|去哪里|เที่ยว/.test(text) || /เที่ยว/.test(rawText)) {
    return `${prefix}我想去中国旅游。`;
  }
  if (/买|多少钱|多少|ซื้อ|ราคา/.test(text) || /ซื้อ|ราคา/.test(rawText)) {
    return `${prefix}买东西时可以问：“这个多少钱？”`;
  }
  if (/会|可以|ได้ไหม/.test(text) || /ได้ไหม/.test(rawText)) {
    return `${prefix}可以。我会帮你慢慢练中文。`;
  }

  return `${prefix}${topicAnswer(topic)}`;
}

function chineseQuestionForThai(rawText) {
  if (/ชื่อ/.test(rawText)) return "老师，你叫什么名字？";
  if (/สบายดี/.test(rawText)) return "老师，你好吗？";
  if (/ชอบ/.test(rawText) && /กิน/.test(rawText)) return "老师，你喜欢吃什么？";
  if (/ชอบ/.test(rawText)) return "老师，你喜欢什么？";
  if (/ที่ไหน/.test(rawText)) return "老师，你在哪儿？";
  if (/อากาศ|ร้อน|ฝน/.test(rawText)) return "今天天气怎么样？";
  if (/เที่ยว/.test(rawText)) return "老师，你想去哪儿旅游？";
  if (/ซื้อ|ราคา/.test(rawText)) return "这个多少钱？";
  return "";
}

function questionCorrection(text) {
  if (/你叫什么名字吗/.test(text)) return "你叫什么名字？";
  if (/你名字是什么/.test(text)) return "你叫什么名字？";
  if (/你是哪里人/.test(text)) return "你是哪国人？";
  if (/你喜欢吃什么吗/.test(text)) return "你喜欢吃什么？";
  return "";
}

function topicAnswer(topic) {
  const answers = {
    greeting: "我很好，谢谢你。",
    study: "我喜欢教中文。",
    weather: "今天可以说：“天气很好”。",
    travel: "我想去中国旅游。",
    food: "我喜欢吃米饭，也喜欢喝茶。",
    shopping: "我想买一本书。",
  };
  return answers[topic] || "可以。我先回答你。";
}

function detectShoppingPractice(text) {
  const wantsPractice = /(想学|想学习|学习|想练|练习|请告诉我|教我|怎么|如何)/.test(text);
  const shoppingPlace = /超市|商店|买东西|买水果|买苹果/.test(text);
  if (!wantsPractice || !shoppingPlace) return "";
  if (/水果|超市/.test(text)) return "fruit";
  if (/苹果/.test(text)) return "apple";
  if (/买东西|购物/.test(text)) return "general";
  return "";
}

function shouldStartShoppingScenario(text) {
  return !!detectShoppingPractice(text);
}

function startShoppingScenario(kind = "apple") {
  currentTopic = "shopping";
  state.currentTopic = currentTopic;
  state.practiceScenario = { type: "shopping", step: "ask_item", target: kind };
  addVocab("水果");
  addVocab("超市");
  addVocab("苹果");
  addVocab("牛奶");
  saveState();
  updateTopicButtons();

  if (kind === "fruit") {
    return [
      "好的，我们练习怎么去超市买水果。",
      "现在你买水果，我在超市工作。",
      "泰语提示：ลูกค้า พนักงานขาย",
      "我：欢迎光临，请问你要买什么？",
    ].join("\n");
  }

  return [
    "好的。现在你买东西，我在商店工作。",
    "泰语提示：ลูกค้า พนักงานขาย",
    "我：欢迎光临，请问你要买什么？",
  ].join("\n");
}

function isShoppingScenarioActive() {
  return state.practiceScenario?.type === "shopping" && state.practiceScenario?.step;
}

function setShoppingStep(step, updates = {}) {
  state.practiceScenario = {
    type: "shopping",
    target: state.practiceScenario?.target || "apple",
    ...state.practiceScenario,
    step,
    ...updates,
  };
  saveState();
}

function endShoppingScenario() {
  state.practiceScenario = { type: null, step: null };
  saveState();
}

function parseSimpleNumber(value) {
  const raw = String(value || "");
  if (/^\d+$/.test(raw)) return Number(raw);
  const map = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  return map[raw] || 0;
}

function numberLabel(value) {
  const map = { 1: "一", 2: "两", 3: "三", 4: "四", 5: "五", 6: "六", 7: "七", 8: "八", 9: "九", 10: "十" };
  return map[value] || String(value);
}

function parseAppleCount(text) {
  const match = text.match(/([一二两三四五六七八九十]|\d+)个苹果/);
  if (!match) return null;
  const value = parseSimpleNumber(match[1]);
  if (!value) return null;
  return { value, label: numberLabel(value) };
}

function parseAppleCountMissingMeasure(text) {
  if (/个苹果/.test(text)) return null;
  const match = text.match(/([一二两三四五六七八九十]|\d+)苹果/);
  if (!match) return null;
  const value = parseSimpleNumber(match[1]);
  if (!value) return null;
  return { value, label: numberLabel(value) };
}

function applePaymentReply(count) {
  const price = count.value;
  setShoppingStep("payment_apple", { appleCount: count.value, appleCountLabel: count.label });
  return `可以。${count.label}个苹果是${price}元。你怎么给我钱？给钱，还是 PromptPay？\n泰语提示：เงินสด / PromptPay`;
}

function handleShoppingScenario(text) {
  const step = state.practiceScenario.step;
  const target = state.practiceScenario.target || "apple";

  if (step === "ask_item") {
    if (target === "fruit") {
      const count = parseAppleCount(text);
      if (count) return applePaymentReply(count);
      const missing = parseAppleCountMissingMeasure(text);
      if (missing) {
        return `你可以说：“我要买${missing.label}个苹果”。请再说一次。\n泰语提示：วัดคำ: 个`;
      }
      if (/苹果/.test(text)) {
        setShoppingStep("ask_apple_count");
        return "好的，你要买几个苹果？\n泰语提示：จำนวนคำถาม: กี่";
      }
      if (/水果/.test(text)) {
        return "好的。我们这儿有苹果。你要买苹果吗？\n泰语提示：ที่นี่มีแอปเปิล";
      }
      return "你可以说：“我要买水果”。也可以说：“我要买苹果”。请再说一次。";
    }

    if (!/苹果/.test(text)) {
      return "你可以说：“我要买苹果”。请再说一遍。";
    }
    const count = parseAppleCount(text);
    if (count) return applePaymentReply(count);
    const missing = parseAppleCountMissingMeasure(text);
    if (missing) {
      return `你可以说：“我要买${missing.label}个苹果”。请再说一次。\n泰语提示：วัดคำ: 个`;
    }
    setShoppingStep("ask_apple_count");
    return "好的，你要买几个苹果？\n泰语提示：จำนวนคำถาม: กี่";
  }

  if (step === "ask_apple_count") {
    const count = parseAppleCount(text);
    if (count) return applePaymentReply(count);

    const missing = parseAppleCountMissingMeasure(text);
    if (missing) {
      return `你可以说：“我要买${missing.label}个苹果”。请再说一次。\n泰语提示：วัดคำ: 个`;
    }

    if (/苹果/.test(text)) {
      return "你要买几个苹果？\n泰语提示：จำนวนคำถาม: กี่";
    }

    return "你可以说：“我要买四个苹果”。\n泰语提示：จำนวนคำถาม: กี่";
  }

  if (step === "payment_apple") {
    if (!/钱|现金|给你|promptpay|PromptPay/i.test(text)) {
      return "你可以说：“给你钱”。或者说：“PromptPay”。";
    }
    setShoppingStep("ask_more");
    return "好的，谢谢。你还要什么？";
  }

  if (step === "ask_more") {
    if (!/牛奶/.test(text)) {
      return "你可以说：“我还要牛奶”。";
    }
    addVocab("颜色");
    setShoppingStep("choose_milk");
    return [
      "好的，牛奶在这儿。你要哪个？",
      "[[MILK_SHELF]]",
      "泰语提示：คุณสามารถอธิบายสิ่งของได้จากสถานที่ สี และใหญ่หรือเล็ก",
    ].join("\n");
  }

  if (step === "choose_milk") {
    if (!/(上面|白色|小|最)/.test(text)) {
      return "你可以说：“我要上面的、白色的、小的”。\n词语提示：上面（ด้านบน）；白色（สีขาว）；小（เล็ก）";
    }
    setShoppingStep("ask_milk_price");
    return "好的，给你。你可以问我：“请问牛奶多少钱一瓶？”\n泰语提示：คุณสามารถสอบถามราคาได้จากฉัน";
  }

  if (step === "ask_milk_price") {
    if (!/多少|钱|多少钱/.test(text)) {
      return "请问我：“牛奶多少钱一瓶？”";
    }
    setShoppingStep("buy_milk");
    return "这个牛奶5元一瓶。";
  }

  if (step === "buy_milk") {
    if (!/要|买|好|可以/.test(text)) {
      return "你可以说：“好的，我要买”。";
    }
    setShoppingStep("payment_all");
    const appleCount = state.practiceScenario.appleCount || 3;
    const total = appleCount + 5;
    return `可以。苹果和牛奶一起${total}元。你怎么给我钱？给钱，还是 PromptPay？`;
  }

  if (step === "payment_all") {
    if (!/钱|现金|给你|promptpay|PromptPay/i.test(text)) {
      return "你可以说：“给你钱”。或者说：“PromptPay”。";
    }
    setShoppingStep("thanks");
    return "没问题。给你苹果和牛奶。";
  }

  if (step === "thanks") {
    endShoppingScenario();
    return "不客气。下次再来！再见。\n泰语提示：โดยปกติแล้วพนักงานจะกล่าวขอบคุณและกล่าวต้อนรับกลับมาอีกครั้งในตอนท้าย";
  }

  endShoppingScenario();
  return "很好。我们继续练习。";
}

function teachThaiText(text) {
  if (/ชื่อ/.test(text)) return "我叫安娜";
  if (/ร้อน/.test(text)) return "今天天气很热";
  if (/ฝน/.test(text)) return "今天下雨了";
  if (/ไม่ชอบ/.test(text)) return "我不喜欢";
  if (/ชอบ/.test(text) && /กิน/.test(text)) return "我喜欢吃米饭";
  if (/ชอบ/.test(text)) return "我喜欢";
  if (/กิน/.test(text)) return "我吃饭了";
  if (/ดื่ม|น้ำ/.test(text)) return "我喝水";
  if (/โรงเรียน/.test(text)) return "我去学校了";
  if (/เรียน|จีน/.test(text)) return "我学习中文";
  if (/เที่ยว/.test(text)) return "我想去旅游";
  if (/ซื้อ/.test(text)) return "我想买东西";
  if (/สวัสดี/.test(text)) return "你好";
  return "我不会用中文说";
}

function findCorrection(text) {
  const corrections = [
    [/^我泰国人$/, "我是泰国人"],
    [/^我是叫(.+)$/, "我叫$1"],
    [/^我叫是(.+)$/, "我叫$1"],
    [/^我今天去学校$/, "我今天去学校了"],
    [/^今天我去学校$/, "我今天去学校了"],
    [/^我去学校在今天$/, "我今天去学校了"],
    [/^天气很热今天$/, "今天天气很热"],
    [/^很热天气$/, "天气很热"],
    [/^我吃饭早上$/, "我早上吃饭了"],
    [/^我昨天买(.+)$/, "我昨天买$1了"],
    [/^我喜欢旅游中国$/, "我喜欢去中国旅游"],
    [/^我在学校学习中文了$/, "我在学校学习中文"],
    [/^我想买东西了$/, "我想买东西"],
  ];

  for (const [pattern, replacement] of corrections) {
    if (pattern.test(text)) {
      return { correct: text.replace(pattern, replacement) };
    }
  }

  if (/^我(喜欢|不喜欢|想)(吃|喝|买|去|学习)/.test(text)) {
    return null;
  }

  if (/^我去.+/.test(text) && !/[了过]$/.test(text)) {
    return { correct: `${text}了` };
  }

  return null;
}

function inferTopic(text) {
  if (/天气|热|冷|下雨|水/.test(text)) return "weather";
  if (/学习|中文|学校|老师|学生|上课|课/.test(text)) return "study";
  if (/旅游|去|中国|北京|上海|飞机|车/.test(text)) return "travel";
  if (/吃|喝|米饭|面条|菜|茶|咖啡|水果|苹果|香蕉/.test(text)) return "food";
  if (/买|商店|钱|多少|衣服|东西|块|个/.test(text)) return "shopping";
  if (/你好|叫|名字|泰国|人|住|怎么样|忙|高兴/.test(text)) return "greeting";
  return null;
}

function positiveReply(text) {
  if (/不喜欢.*天气|天气.*不喜欢/.test(text)) return encouragement(text) + "你用了“不喜欢”和“天气”。";
  if (/不喜欢/.test(text)) return encouragement(text) + "你用了“不喜欢”。";
  if (/喜欢/.test(text)) return encouragement(text) + "你用了“喜欢”，很好。";
  if (/热|冷|下雨/.test(text)) return encouragement(text) + "你会说天气了。";
  if (/我叫|我是/.test(text)) return encouragement(text) + "这个自我介绍很自然。";
  if (text.length <= 3) return "可以。我们慢慢说，再多说一点就更好。";
  return encouragement(text) + contextualAcknowledge(text);
}

function contextualAcknowledge(text) {
  const travelWithPerson = text.match(/^我想和(.{1,8})去(.{1,12})$/);
  if (travelWithPerson) return `好的，你想和${travelWithPerson[1]}去${travelWithPerson[2]}。`;

  const wantTravelPlace = text.match(/^我想去(.{1,12})$/);
  if (wantTravelPlace) return `好的，你想去${wantTravelPlace[1]}。`;

  const wentPlace = text.match(/^我去(.{1,12})了$/);
  if (wentPlace) return `好的，你去了${wentPlace[1]}。`;

  const shoppingItem = text.match(/^我要买(.{1,12})$/) || text.match(/^我想买(.{1,12})$/);
  if (shoppingItem) return `好的，你想买${shoppingItem[1]}。`;

  const studyPlace = text.match(/^我在(.{1,8})学习(.{1,8})$/);
  if (studyPlace) return `好的，你在${studyPlace[1]}学习${studyPlace[2]}。`;

  const livePlace = text.match(/^我住在(.{1,12})$/);
  if (livePlace) return `好的，你住在${livePlace[1]}。`;

  return "我听懂了，我们接着说。";
}

function encouragement(text) {
  const phrases = [
    "很好！",
    "说得不错！",
    "很棒，继续！",
    "可以，这样说听得懂。",
    "进步很好！",
    "你说得很好。",
    "好，你敢说中文了！",
    "不错，我们继续练。",
  ];
  const seed = Array.from(text).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return phrases[seed % phrases.length];
}

function followAfterStudentQuestion(rawText, text, topic) {
  const context = studentContext(rawText, text);
  if (context.asksTeacherTea) {
    return { question: "你喜欢喝绿茶吗？", thai: "คุณชอบดื่มชาเขียวไหม", gloss: "绿茶（ชาเขียว）" };
  }
  if (context.asksTeacherDrink) {
    return { question: "你现在想喝茶吗？", thai: "ตอนนี้คุณอยากดื่มชาไหม", gloss: "茶（ชา）" };
  }
  return nextQuestion(topic, text);
}

function nextQuestion(topic, text) {
  rememberQuestionsFromText(getLastTeacherText());
  const candidates = [];
  const newInfo = newInfoFollowUp(text);
  if (newInfo) candidates.push(newInfo);
  const specific = specificFollowUp(text);
  if (specific) candidates.push(specific);

  const topicList = rotateQuestionList(followUps[topic] || followUps.greeting, topic);
  candidates.push(...topicList);

  const fallback = fallbackQuestionsForTopic(topic, text);
  candidates.push(...fallback);

  const item = candidates.find((candidate) => !hasAsked(candidate.question)) || fallback.find((candidate) => !hasAsked(candidate.question)) || fallback[0];
  saveState();
  return item;
}

function fallbackQuestionsForTopic(topic, text) {
  const items = {
    greeting: [
      { question: "你今天想做什么？", thai: "วันนี้คุณอยากทำอะไร", gloss: "做（ทำ）" },
      { question: "你今天忙不忙？", thai: "วันนี้คุณยุ่งไหม", gloss: "忙（ยุ่ง）" },
      { question: "你今天高兴吗？", thai: "วันนี้คุณดีใจไหม", gloss: "高兴（ดีใจ）" },
    ],
    study: [
      { question: "你今天想学什么？", thai: "วันนี้คุณอยากเรียนอะไร", gloss: "学（เรียน）" },
      { question: "你几点学习中文？", thai: "คุณเรียนภาษาจีนกี่โมง", gloss: "几点（กี่โมง）" },
      { question: "你在哪儿学习？", thai: "คุณเรียนที่ไหน", gloss: "哪儿（ที่ไหน）" },
    ],
    weather: [
      { question: "你为什么不喜欢今天的天气？", thai: "ทำไมคุณไม่ชอบอากาศวันนี้", gloss: "为什么（ทำไม）" },
      { question: "今天热不热？", thai: "วันนี้ร้อนไหม", gloss: "热（ร้อน）" },
      { question: "你喜欢冷天吗？", thai: "คุณชอบอากาศหนาวไหม", gloss: "冷（lěng）" },
    ],
    travel: [
      { question: "你想去哪儿？", thai: "คุณอยากไปที่ไหน", gloss: "哪儿（ที่ไหน）" },
      { question: "你什么时候去？", thai: "คุณจะไปเมื่อไหร่", gloss: "什么时候（เมื่อไหร่）" },
      { question: "你想和谁去？", thai: "คุณอยากไปกับใคร", gloss: "谁（ใคร）" },
    ],
    food: [
      { question: "你现在想吃什么？", thai: "ตอนนี้คุณอยากกินอะไร", gloss: "什么（อะไร）" },
      { question: "你想吃几个香蕉？", thai: "คุณอยากกินกล้วยกี่ลูก", gloss: "几个（กี่）" },
      { question: "你每天吃水果吗？", thai: "คุณกินผลไม้ทุกวันไหม", gloss: "水果（ผลไม้）" },
      { question: "你喜欢喝什么？", thai: "คุณชอบดื่มอะไร", gloss: "喝（ดื่ม）" },
    ],
    shopping: [
      { question: "你现在想买什么？", thai: "ตอนนี้คุณอยากซื้ออะไร", gloss: "买（ซื้อ）" },
      { question: "你想买几个？", thai: "คุณอยากซื้อกี่อัน", gloss: "几个（กี่อัน）" },
      { question: "这个多少钱？", thai: "อันนี้ราคาเท่าไหร่", gloss: "多少钱（ราคาเท่าไหร่）" },
    ],
  };
  return items[topic] || items.greeting;
}

function lastTeacherAskedAboutFriendName() {
  const last = getLastTeacherText();
  return /朋友.*叫什么名字|朋友.*名字/.test(last);
}

function hasPersonNameInfo(text) {
  return /(朋友|同学|老师|他|她).{0,6}(叫|名字是)[\u4e00-\u9fa5A-Za-z]{1,12}/.test(text);
}

function personPronoun(text) {
  return /她/.test(text) ? "她" : "他";
}

function newInfoFollowUp(text) {
  const isFriendContext = /朋友|中国朋友|同学/.test(text) || /^(他|她)/.test(text) || lastTeacherAskedAboutFriendName();
  const person = personPronoun(text);
  if (isFriendContext && (hasPersonNameInfo(text) || /^(他|她)叫[\u4e00-\u9fa5A-Za-z]{1,12}$/.test(text))) {
    return { question: `${person}是你的同学吗？`, thai: "เขา/เธอเป็นเพื่อนร่วมชั้นของคุณไหม", gloss: "同学（เพื่อนร่วมชั้น）" };
  }

  if (isFriendContext && /^(他|她)是(我|我的)?同学$/.test(text)) {
    return { question: "你们在哪儿认识？", thai: "พวกคุณรู้จักกันที่ไหน", gloss: "认识（รู้จัก）" };
  }

  if (isFriendContext && /(他|她).{0,4}(喜欢|爱)(吃|喝|学习|中文|旅游|运动|足球|篮球)/.test(text)) {
    return { question: "你也喜欢吗？", thai: "คุณก็ชอบไหม", gloss: "也（ก็ / ด้วย）" };
  }

  if (isFriendContext && /(他|她).{0,6}(学习|上学|上课)/.test(text)) {
    return { question: "你们一起学习吗？", thai: "พวกคุณเรียนด้วยกันไหม", gloss: "一起（ด้วยกัน）" };
  }

  if (isFriendContext && /(他|她).{0,6}(住在|在).{1,8}/.test(text)) {
    return { question: `你经常见${person}吗？`, thai: "คุณเจอเขา/เธอบ่อยไหม", gloss: "经常（บ่อย）" };
  }

  return null;
}

function rotateQuestionList(list, topic) {
  const index = lastQuestionIndex[topic] || 0;
  lastQuestionIndex[topic] = index + 1;
  if (!list.length) return [];
  return list.slice(index % list.length).concat(list.slice(0, index % list.length));
}

function specificFollowUp(text) {
  if (/不喜欢.*天气|天气.*不喜欢/.test(text)) {
    return { question: "你为什么不喜欢今天的天气？", thai: "ทำไมคุณไม่ชอบอากาศวันนี้", gloss: "不喜欢（ไม่ชอบ）" };
  }
  const wantEat = text.match(/我(?:现在)?想吃([\u4e00-\u9fa5]{1,8})/);
  if (wantEat) {
    const food = wantEat[1];
    if (/香蕉/.test(food)) {
      const bananaQuestions = [
        { question: "你想吃几个香蕉？", thai: "คุณอยากกินกล้วยกี่ลูก", gloss: "几个（กี่）" },
        { question: "你什么时候想吃香蕉？", thai: "คุณอยากกินกล้วยเมื่อไหร่", gloss: "什么时候（เมื่อไหร่）" },
        { question: "你每天吃香蕉吗？", thai: "คุณกินกล้วยทุกวันไหม", gloss: "每天（ทุกวัน）" },
      ];
      return bananaQuestions.find((item) => !hasAsked(item.question)) || bananaQuestions[0];
    }
    return { question: `你什么时候想吃${food}？`, thai: "คุณอยากกินเมื่อไหร่", gloss: "什么时候（เมื่อไหร่）" };
  }
  if (/我叫|名字/.test(text)) return { question: "你是哪国人？", thai: "คุณเป็นคนประเทศอะไร", gloss: "哪国人（คนประเทศอะไร）" };
  if (/泰国/.test(text)) return { question: "你住在哪儿？", thai: "คุณอยู่ที่ไหน", gloss: "住（อยู่）" };
  if (/家/.test(text)) return { question: "你家有几口人？", thai: "บ้านคุณมีกี่คน", gloss: "家（บ้าน）" };
  if (/朋友/.test(text)) return { question: "你朋友叫什么名字？", thai: "เพื่อนของคุณชื่ออะไร", gloss: "朋友（เพื่อน）" };
  if (/高兴|忙/.test(text)) return { question: "你明天也忙吗？", thai: "พรุ่งนี้คุณก็ยุ่งไหม", gloss: "明天（พรุ่งนี้）" };
  if (/天气|热|冷/.test(text)) return { question: "你喜欢今天的天气吗？", thai: "คุณชอบอากาศวันนี้ไหม", gloss: "喜欢（ชอบ）" };
  if (/下雨/.test(text)) return { question: "你今天想出门吗？", thai: "วันนี้คุณอยากออกไปข้างนอกไหม", gloss: "出门（ออกไปข้างนอก）" };
  if (/米饭|面条|菜|水果|苹果|香蕉/.test(text)) return { question: "你每天吃这个吗？", thai: "คุณกินสิ่งนี้ทุกวันไหม", gloss: "每天（ทุกวัน）" };
  if (/茶|咖啡|水/.test(text)) return { question: "你现在想喝吗？", thai: "ตอนนี้คุณอยากดื่มไหม", gloss: "现在（ตอนนี้）" };
  if (/学校/.test(text)) return { question: "你几点去学校？", thai: "คุณไปโรงเรียนกี่โมง", gloss: "几点（กี่โมง）" };
  if (/中文/.test(text)) return { question: "你喜欢学习中文吗？", thai: "คุณชอบเรียนภาษาจีนไหม", gloss: "学习（ศึกษา）" };
  if (/旅游|中国|北京|上海/.test(text)) return { question: "你想什么时候去？", thai: "คุณอยากไปเมื่อไหร่", gloss: "什么时候（เมื่อไหร่）" };
  if (/买/.test(text)) return { question: "你想买几个？", thai: "คุณอยากซื้อกี่อัน", gloss: "几个（กี่อัน）" };
  return null;
}

function hintLine(item) {
  const gloss = item.gloss || topicGloss[currentTopic];
  return `词语提示：${gloss}\n泰语提示：${item.thai}`;
}

function rememberFromText(text) {
  const nameMatch = text.match(/我叫([\u4e00-\u9fa5A-Za-z]{1,12})/);
  if (nameMatch) {
    state.profile.name = sanitizeName(nameMatch[1]);
    studentName.value = state.profile.name;
  }

  if (/喜欢/.test(text)) {
    state.profile.lastLike = text;
  }

  state.profile.lastAnswerAt = new Date().toISOString();
  saveState();
}

function addVocabForTopic(topic) {
  const topicWord = {
    greeting: "名字",
    study: "学习",
    weather: "天气",
    travel: "旅游",
    food: "米饭",
    shopping: "多少",
  }[topic];
  if (topicWord) addVocab(topicWord);
}

function addVocabForText(text) {
  Object.keys(vocabBank).forEach((word) => {
    if (text.includes(word)) addVocab(word);
  });
}

function addVocab(word) {
  if (!vocabBank[word]) return;
  if (state.vocab.some((item) => item.word === word)) return;
  state.vocab.push({ word, ...vocabBank[word], addedAt: Date.now() });
  saveState();
  renderVocab();
}

function renderVocab() {
  vocabList.innerHTML = "";
  if (!state.vocab.length) {
    const empty = document.createElement("div");
    empty.className = "file-summary";
    empty.innerHTML = "练习后会自动记录新词。<br><small>หลังฝึก ระบบจะบันทึกคำศัพท์ใหม่</small>";
    vocabList.append(empty);
    return;
  }

  state.vocab.forEach((item) => {
    const row = document.createElement("div");
    row.className = "vocab-item";
    row.innerHTML = `<strong>${escapeHtml(item.word)}</strong><small>泰语：${escapeHtml(item.meaning)}</small><br>${escapeHtml(item.example)}`;
    vocabList.append(row);
  });
}

function sanitizeName(value) {
  const text = String(value || "").trim().replace(/\s+/g, "");
  if (!text) return "";
  if (/[?？吗呢]|叫什么|名字|老师|智能体|中文|泰语|学习|天气|旅游|购物|多少|喜欢/.test(text)) return "";
  if (text.length > 12) return "";
  return text;
}

function updateTopicButtons() {
  document.querySelectorAll(".topic-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.topic === currentTopic);
  });
}

function updateVoiceStatus() {
  speakToggle.classList.toggle("is-on", speechEnabled);
  voiceStatus.textContent = speechEnabled ? "自然语音已开启 · เปิดเสียงธรรมชาติ" : "老师语音已关闭 · ปิดเสียงครู";
}

function setupRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceStatus.textContent = "此浏览器不支持语音输入 · เบราว์เซอร์นี้ไม่รองรับการพูด";
    return null;
  }

  const instance = new SpeechRecognition();
  instance.continuous = true;
  instance.interimResults = true;
  instance.lang = recognitionLang.value;

  instance.onstart = () => {
    isListening = true;
    listenButton.classList.add("is-recording");
    updateListeningStatus();
  };

  instance.onend = () => {
    if (Date.now() < listenDeadline) {
      window.setTimeout(() => {
        try {
          recognition.start();
        } catch {
          finishListening(false);
        }
      }, 180);
      return;
    }
    finishListening(true);
  };

  instance.onresult = (event) => {
    let finalText = "";
    let interimText = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalText += transcript;
      } else {
        interimText += transcript;
      }
    }
    if (finalText) {
      recognitionFinalText = `${recognitionFinalText} ${finalText}`.trim();
    }
    recognitionInterimText = interimText;
    studentInput.value = [recognitionFinalText, recognitionInterimText].filter(Boolean).join(" ");
  };

  return instance;
}

function toggleListening() {
  if (!recognition) recognition = setupRecognition();
  if (!recognition) return;
  recognition.lang = recognitionLang.value;
  if (isListening) {
    listenDeadline = 0;
    recognition.stop();
  } else {
    startLongListening();
  }
}

function startLongListening() {
  recognitionFinalText = "";
  recognitionInterimText = "";
  listenDeadline = Date.now() + 30000;
  clearInterval(listenTimer);
  listenTimer = setInterval(updateListeningStatus, 500);
  try {
    recognition.start();
  } catch {
    finishListening(false);
  }
}

function finishListening(shouldSubmit) {
  clearInterval(listenTimer);
  listenTimer = null;
  listenDeadline = 0;
  isListening = false;
  listenButton.classList.remove("is-recording");
  const text = [recognitionFinalText, recognitionInterimText].filter(Boolean).join(" ").trim();
  if (text) studentInput.value = text;
  updateVoiceStatus();
  if (shouldSubmit && text) {
    chatForm.requestSubmit();
  }
}

function updateListeningStatus() {
  if (!isListening || !listenDeadline) return;
  const seconds = Math.max(0, Math.ceil((listenDeadline - Date.now()) / 1000));
  if (seconds <= 0) {
    voiceStatus.textContent = "正在整理你的回答 · กำลังจัดคำตอบ";
    try {
      recognition.stop();
    } catch {
      finishListening(true);
    }
    return;
  }
  voiceStatus.textContent = `正在听学生说话，还剩 ${seconds} 秒 · กำลังฟัง เหลือ ${seconds} วินาที`;
}

function initNaturalVoice() {
  if (!window.speechSynthesis) return;
  chooseChineseVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    chooseChineseVoice();
  };
}

function chooseChineseVoice() {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const chineseVoices = voices.filter((voice) => /zh|cmn|yue/i.test(voice.lang || ""));
  const preferredNames = [
    "Xiaoxiao",
    "Yunxi",
    "Yunyang",
    "Tingting",
    "Meijia",
    "Mei-Jia",
    "Sinji",
    "Li-Mu",
    "Google 普通话",
    "Google 國語",
    "Google 中文",
  ];

  preferredChineseVoice =
    preferredNames
      .map((name) => chineseVoices.find((voice) => voice.name.includes(name)))
      .find(Boolean) ||
    chineseVoices.find((voice) => /female|女|普通话|國語|Mandarin/i.test(voice.name)) ||
    chineseVoices[0] ||
    voices[0];

  return preferredChineseVoice;
}

function speakChinese(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const chineseText = text
    .split("\n")
    .filter((line) => !line.startsWith("泰语提示：") && !line.startsWith("词语提示：") && line !== "[[MILK_SHELF]]")
    .join(" ");
  const chunks = splitSpeechChunks(chineseText);
  speakChunks(chunks);
}

function splitSpeechChunks(text) {
  return (
    text
      .replace(/\s+/g, " ")
      .match(/[^。！？?！]+[。！？?！]?/g) || []
  ).map((chunk) => chunk.trim()).filter(Boolean);
}

function speechStyleFor(chunk, index) {
  const isQuestion = /[？?]$/.test(chunk);
  const isPraise = /很好|可以|不错|谢谢|不客气/.test(chunk);
  const isCorrection = /可以说|请再说|请说/.test(chunk);
  return {
    rate: isQuestion ? 0.76 : isCorrection ? 0.68 : isPraise ? 0.82 : 0.74 + (index % 2) * 0.03,
    pitch: isQuestion ? 1.15 : isPraise ? 1.08 : isCorrection ? 0.98 : 1.04,
    pause: isQuestion ? 260 : isCorrection ? 220 : 150,
  };
}

function speakChunks(chunks, index = 0) {
  if (!chunks.length || index >= chunks.length) return;
  const voice = preferredChineseVoice || chooseChineseVoice();
  const chunk = chunks[index];
  const style = speechStyleFor(chunk, index);
  const utterance = new SpeechSynthesisUtterance(chunk);
  utterance.lang = voice?.lang || "zh-CN";
  utterance.voice = voice || null;
  utterance.rate = style.rate;
  utterance.pitch = style.pitch;
  utterance.volume = 1;
  utterance.onend = () => {
    window.setTimeout(() => speakChunks(chunks, index + 1), style.pause);
  };
  utterance.onerror = () => {
    window.setTimeout(() => speakChunks(chunks, index + 1), 80);
  };
  window.speechSynthesis.speak(utterance);
}

function readPracticeFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    fileContext = String(reader.result || "").slice(0, 5000);
    const guess = inferTopic(fileContext) || currentTopic;
    fileSummary.innerHTML = `已读取：${escapeHtml(file.name)}。可以用它练习“${topicGloss[guess]}”。<br><small>อ่านไฟล์แล้ว ใช้ไฟล์นี้ฝึกหัวข้อได้</small>`;
    currentTopic = guess;
    state.currentTopic = guess;
    saveState();
    updateTopicButtons();
    const start = openingQuestions[guess];
    teacherSay(`我看到了这个文件。我们用它练习${topicGloss[guess]}。${start.question}\n${hintLine(start)}`);
  };
  reader.readAsText(file);
}

async function runSearch() {
  const query = searchQuery.value.trim();
  if (!query) return;
  searchOutput.innerHTML = "正在搜索...<br><small>กำลังค้นหา...</small>";

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Search endpoint is not available.");
    const result = await response.json();
    if (!result.summary && !result.url) throw new Error("No useful result.");

    searchOutput.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = result.title || query;
    searchOutput.append(title);

    if (result.summary) {
      const text = document.createElement("div");
      text.textContent = result.summary;
      searchOutput.append(text);
    }

    if (result.url) {
      const link = document.createElement("a");
      link.href = result.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "打开来源 · เปิดแหล่งข้อมูล";
      searchOutput.append(link);
    }
  } catch {
    const url = `https://www.google.com/search?q=${encodeURIComponent(`${query} HSK 2 中文 例句`)}`;
    searchOutput.innerHTML = `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">打开网页搜索：${escapeHtml(query)} · เปิดการค้นหาเว็บ</a>`;
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

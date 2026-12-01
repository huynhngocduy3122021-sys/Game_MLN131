/* TÔI LÀ AI? — Bộ thẻ trình chiếu MLN131. Chỉnh nội dung trong QUESTIONS. */
'use strict';

const QUESTIONS = [
  {
    "answer": "Giai cấp công nhân Việt Nam",
    "hints": [
      "Tôi là một lực lượng xã hội có vai trò quan trọng trong quá trình công nghiệp hóa, hiện đại hóa đất nước.",
      "Tôi đại diện cho phương thức sản xuất tiên tiến và giữ vai trò nòng cốt trong liên minh với các lực lượng xã hội khác.",
      "Tôi là giai cấp lãnh đạo cách mạng Việt Nam thông qua đội tiền phong là Đảng Cộng sản Việt Nam."
    ],
    "explanation": "Giai cấp công nhân giữ vai trò lãnh đạo thông qua Đảng Cộng sản Việt Nam và là lực lượng nòng cốt trong khối liên minh.",
    "image": "assets/01-cong-nhan.jpg",
    "imageAlt": "Công nhân sản xuất điện tử tại Việt Nam",
    "imageSource": "https://thanhnien.vn/viet-nam-tro-thanh-cu-diem-san-xuat-cua-the-gioi-1851435841.htm",
    "imageCredit": ""
  },
  {
    "answer": "Giai cấp nông dân Việt Nam",
    "hints": [
      "Khi nền kinh tế phát triển và chuyển dịch cơ cấu, số lượng và tỷ trọng của tôi trong xã hội cũng có sự thay đổi.",
      "Tôi là một lực lượng quan trọng trong khối liên minh và góp phần bảo đảm sự phát triển ổn định của đất nước.",
      "Tôi gắn bó chủ yếu với hoạt động sản xuất nông nghiệp, đời sống nông thôn và xây dựng nông thôn mới."
    ],
    "explanation": "Giai cấp nông dân là lực lượng quan trọng trong khối liên minh, gắn với sản xuất nông nghiệp và xây dựng nông thôn mới.",
    "image": "assets/02-nong-dan.jpg",
    "imageAlt": "Nông dân thu hoạch lúa ở Mỹ Tho",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Rizi%C3%A8re_au_Vietnam-05.JPG",
    "imageCredit": "Ảnh: Wayne77 · CC BY-SA 3.0"
  },
  {
    "answer": "Đội ngũ trí thức Việt Nam",
    "hints": [
      "Vai trò của tôi ngày càng quan trọng khi khoa học, công nghệ và đổi mới sáng tạo phát triển.",
      "Tôi góp phần tạo ra, truyền bá và ứng dụng tri thức vào các lĩnh vực của đời sống xã hội.",
      "Tôi là lực lượng lao động sáng tạo đặc biệt quan trọng trong xây dựng nền kinh tế tri thức và công nghiệp hóa, hiện đại hóa."
    ],
    "explanation": "Đội ngũ trí thức tạo ra, truyền bá và ứng dụng tri thức, góp phần phát triển khoa học, công nghệ và đổi mới sáng tạo.",
    "image": "assets/03-tri-thuc.jpg",
    "imageAlt": "Hình ảnh minh họa nghiên cứu khoa học",
    "imageSource": "https://vietnamnet.vn/en/university-awards-up-to-vnd1-billion-for-scientists-with-international-patents-2405102.html",
    "imageCredit": ""
  },
  {
    "answer": "Liên minh giai cấp công nhân, giai cấp nông dân và đội ngũ trí thức",
    "hints": [
      "Tôi được hình thành từ sự hợp tác giữa các lực lượng xã hội có vị trí và vai trò khác nhau nhưng cùng hướng đến mục tiêu chung.",
      "Tôi góp phần tạo nên nền tảng chính trị – xã hội vững chắc cho công cuộc xây dựng chủ nghĩa xã hội.",
      "Tôi là sự liên kết giữa ba lực lượng tiêu biểu: người lao động công nghiệp, người sản xuất nông nghiệp và người lao động trí óc."
    ],
    "explanation": "Ba lực lượng hợp tác vì mục tiêu chung, tạo nền tảng chính trị – xã hội cho xây dựng chủ nghĩa xã hội.",
    "image": "assets/04-lien-minh.jpg",
    "imageAlt": "Diễn đàn hợp tác giữa nhà nông và các lực lượng hỗ trợ",
    "imageSource": "https://thanglong.baochinhphu.vn/phat-huy-vai-tro-lien-ket-4-nha-tai-dien-dan-khuyen-nong-nhip-cau-nha-nong-103260415132519095.htm",
    "imageCredit": ""
  },
  {
    "answer": "Liên minh về kinh tế",
    "hints": [
      "Tôi giúp các giai cấp, tầng lớp trong khối liên minh gắn kết thông qua những lợi ích thiết thực.",
      "Tôi được thực hiện thông qua hợp tác sản xuất, phát triển các ngành và ứng dụng khoa học, kỹ thuật.",
      "Tôi hướng đến đáp ứng nhu cầu, lợi ích vật chất và xây dựng cơ sở vật chất – kỹ thuật cho chủ nghĩa xã hội."
    ],
    "explanation": "Hợp tác sản xuất và ứng dụng khoa học, kỹ thuật gắn kết lợi ích vật chất, góp phần xây dựng cơ sở vật chất – kỹ thuật.",
    "image": "assets/05-kinh-te.jpg",
    "imageAlt": "Các lực lượng trao đổi trên cánh đồng lúa",
    "imageSource": "https://thanglong.baochinhphu.vn/phat-huy-vai-tro-lien-ket-4-nha-tai-dien-dan-khuyen-nong-nhip-cau-nha-nong-103260415132519095.htm",
    "imageCredit": ""
  },
  {
    "answer": "Liên minh về chính trị",
    "hints": [
      "Tôi giúp các lực lượng trong xã hội thống nhất về mục tiêu và định hướng phát triển đất nước.",
      "Tôi góp phần củng cố sự đoàn kết, ổn định và sức mạnh của hệ thống chính trị.",
      "Tôi hướng đến bảo vệ chế độ chính trị, giữ vững độc lập dân tộc và định hướng đi lên chủ nghĩa xã hội."
    ],
    "explanation": "Thống nhất mục tiêu chính trị giúp củng cố đoàn kết, giữ vững độc lập dân tộc và định hướng xã hội chủ nghĩa.",
    "image": "assets/06-chinh-tri.jpg",
    "imageAlt": "Hội nghị về vai trò đại diện các tầng lớp nhân dân",
    "imageSource": "https://thanglong.baochinhphu.vn/khang-dinh-vai-tro-la-to-chuc-dai-dien-cho-cac-tang-lop-nhan-dan-103240618152806764.htm",
    "imageCredit": ""
  },
  {
    "answer": "Liên minh về văn hóa – xã hội",
    "hints": [
      "Tôi hướng đến việc nâng cao chất lượng cuộc sống, không chỉ quan tâm đến tăng trưởng kinh tế.",
      "Tôi chú trọng thu hẹp khoảng cách giàu nghèo, nâng cao chất lượng nguồn nhân lực và thực hiện các chính sách xã hội.",
      "Tôi gắn phát triển văn hóa với tiến bộ, công bằng xã hội, chăm sóc sức khỏe và bảo đảm an sinh xã hội."
    ],
    "explanation": "Liên minh gắn phát triển văn hóa với tiến bộ, công bằng và an sinh xã hội, hướng tới nâng cao chất lượng cuộc sống.",
    "image": "assets/07-van-hoa-xa-hoi.jpg",
    "imageAlt": "Bác sĩ khám sức khỏe cho người dân",
    "imageSource": "https://tphcm.baochinhphu.vn/kham-suc-khoe-toan-dan-tu-chinh-sach-den-quan-ly-suc-khoe-lau-dai-101261019184921444.htm",
    "imageCredit": ""
  },
  {
    "answer": "Cơ cấu xã hội – giai cấp",
    "hints": [
      "Tôi phản ánh sự tồn tại và mối quan hệ giữa những nhóm người có vị trí khác nhau trong xã hội.",
      "Sự biến đổi của tôi gắn liền với sự biến đổi của cơ cấu kinh tế trong thời kỳ quá độ lên chủ nghĩa xã hội.",
      "Tôi là hệ thống các giai cấp, tầng lớp cùng những quan hệ về sở hữu tư liệu sản xuất, tổ chức quản lý sản xuất và địa vị chính trị – xã hội."
    ],
    "explanation": "Hệ thống các giai cấp, tầng lớp và quan hệ giữa họ; sự biến đổi của hệ thống này gắn với biến đổi của cơ cấu kinh tế.",
    "image": "assets/08-co-cau.png",
    "imageAlt": "Biểu đồ lao động theo khu vực kinh tế giai đoạn 2021–2025",
    "imageSource": "https://www.nso.gov.vn/du-lieu-va-so-lieu-thong-ke/2026/01/thi-truong-lao-dong-viec-lam-cua-viet-nam-nam-2025-nhung-diem-sang-va-han-che/",
    "imageCredit": ""
  }
];

const MAIN_ROUNDS = 5;

// Bộ thẻ trình chiếu: mỗi vòng tự lưu các gợi ý/đáp án đã mở.
class RoundDeck {
  constructor() { this.reset(); }

  reset() {
    this.roundIndex = 0;
    this.rounds = QUESTIONS.map(() => ({ hintCount: 0, revealed: false }));
  }

  get current() { return this.rounds[this.roundIndex]; }

  goTo(index) {
    if (!Number.isInteger(index) || index < 0 || index >= QUESTIONS.length) return false;
    this.roundIndex = index;
    return true;
  }

  next() { return this.goTo(this.roundIndex + 1); }
  previous() { return this.goTo(this.roundIndex - 1); }

  revealHint() {
    if (this.current.hintCount >= 3) return false;
    this.current.hintCount += 1;
    return true;
  }

  revealAnswer() {
    if (this.current.revealed) return false;
    this.current.revealed = true;
    return true;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { RoundDeck, QUESTIONS, MAIN_ROUNDS };
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeGame, { once: true });
  else initializeGame();
}

function initializeGame() {
  const deck = new RoundDeck();
  const $ = id => document.getElementById(id);
  const hintCards = [...document.querySelectorAll('.hint-card')];
  const roundButtons = [];
  const pad = value => String(value).padStart(2, '0');

  QUESTIONS.forEach((question, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'round-button';
    button.dataset.round = index;
    const isBonus = index >= MAIN_ROUNDS;
    const localNumber = isBonus ? index - MAIN_ROUNDS + 1 : index + 1;
    button.setAttribute('aria-label', `${isBonus ? 'Vòng phụ' : 'Vòng chính'} ${localNumber}`);
    const number = document.createElement('span');
    number.className = 'round-number';
    number.textContent = pad(localNumber);
    const label = document.createElement('span');
    label.className = 'round-name';
    label.textContent = isBonus ? `Vòng phụ ${localNumber}` : `Danh tính ${pad(localNumber)}`;
    button.append(number, label);
    button.addEventListener('click', () => { deck.goTo(index); render(); });
    $(isBonus ? 'bonus-rounds' : 'main-rounds').append(button);
    roundButtons.push(button);
  });

  function render() {
    const question = QUESTIONS[deck.roundIndex];
    const state = deck.current;
    const isBonus = deck.roundIndex >= MAIN_ROUNDS;
    const localNumber = isBonus ? deck.roundIndex - MAIN_ROUNDS + 1 : deck.roundIndex + 1;
    $('round-label').textContent = `${isBonus ? 'VÒNG PHỤ' : 'VÒNG'} ${pad(localNumber)} / ${pad(isBonus ? QUESTIONS.length - MAIN_ROUNDS : MAIN_ROUNDS)}`;
    $('status-label').textContent = state.revealed ? 'Đã mở danh tính' : 'Danh tính bí mật';
    $('hints-count').textContent = `${state.hintCount} / 3 đã mở`;
    $('mystery-content').hidden = state.revealed;
    $('answer-content').hidden = !state.revealed;
    $('mystery-card').classList.toggle('revealed', state.revealed);
    $('mystery-card').classList.toggle('long-answer', question.answer.length > 50);
    $('answer-title').textContent = state.revealed ? question.answer : '';
    $('answer-explanation').textContent = state.revealed ? question.explanation : '';
    $('answer-image').src = state.revealed ? question.image : '';
    $('answer-image').alt = state.revealed ? question.imageAlt : '';
    $('answer-image-source').href = question.imageSource;
    $('answer-image-credit').textContent = question.imageCredit;
    $('answer-image-credit').hidden = !question.imageCredit;

    hintCards.forEach((card, index) => {
      const opened = index < state.hintCount;
      card.classList.toggle('opened', opened);
      card.classList.toggle('next', index === state.hintCount);
      card.disabled = index !== state.hintCount || state.hintCount >= 3;
      card.querySelector('.hint-text').textContent = opened ? question.hints[index] : '';
      card.querySelector('.hint-front').setAttribute('aria-hidden', String(opened));
      card.querySelector('.hint-back').setAttribute('aria-hidden', String(!opened));
      card.setAttribute('aria-label', opened ? `Gợi ý ${index + 1}: ${question.hints[index]}` : `Mở gợi ý ${index + 1}`);
    });
    roundButtons.forEach((button, index) => {
      button.classList.toggle('active', index === deck.roundIndex);
      button.classList.toggle('done', deck.rounds[index].revealed);
      if (index === deck.roundIndex) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    $('hint-btn').disabled = state.hintCount === 3;
    $('answer-btn').disabled = state.revealed;
    $('previous-btn').disabled = deck.roundIndex === 0;
    $('next-btn').textContent = deck.roundIndex === QUESTIONS.length - 1 ? 'Chơi lại' : deck.roundIndex === MAIN_ROUNDS - 1 ? 'Sang vòng phụ' : 'Vòng tiếp';
    $('announcer').textContent = `${$('round-label').textContent}. ${state.revealed ? question.answer : `Đã mở ${state.hintCount} gợi ý.`}`;
  }

  const openHint = () => { deck.revealHint(); render(); };
  $('hint-btn').addEventListener('click', openHint);
  hintCards.forEach(card => card.addEventListener('click', openHint));
  $('answer-btn').addEventListener('click', () => { deck.revealAnswer(); render(); });
  $('previous-btn').addEventListener('click', () => { deck.previous(); render(); });
  $('next-btn').addEventListener('click', () => {
    if (deck.roundIndex === QUESTIONS.length - 1) deck.reset();
    else deck.next();
    render();
  });

  // Các phím tắt nhỏ gọn cho người trình chiếu; không hiện thêm bảng điều khiển.
  document.addEventListener('keydown', event => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target instanceof Element && (event.target.closest('input, textarea, select') || event.target.isContentEditable)) return;
    const key = event.key.toLowerCase();
    const shortcuts = { h: 'hint-btn', a: 'answer-btn', n: 'next-btn', p: 'previous-btn', arrowright: 'next-btn', arrowleft: 'previous-btn' };
    if (shortcuts[key]) {
      event.preventDefault();
      const button = $(shortcuts[key]);
      if (!button.disabled) button.click();
    } else if (/^[1-8]$/.test(key)) {
      event.preventDefault();
      deck.goTo(Number(key) - 1);
      render();
    } else if (key === 'f') {
      event.preventDefault();
      const action = document.fullscreenElement
        ? document.exitFullscreen?.()
        : document.documentElement.requestFullscreen?.();
      if (action) action.catch(() => { $('announcer').textContent = 'Có thể nhấn F11 để mở toàn màn hình.'; });
    }
  });
  render();
}

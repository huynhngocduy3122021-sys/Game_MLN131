/* TÔI LÀ AI? — Bộ thẻ trình chiếu MLN131. Chỉnh nội dung trong QUESTIONS. */
'use strict';

const QUESTIONS = [
  {
    "answer": "Giai cấp công nhân Việt Nam",
    "hints": [
      "Tôi gắn liền với sự phát triển của nền sản xuất hiện đại và có vai trò quan trọng trong quá trình chuyển đổi nền kinh tế.",
      "Tôi là lực lượng đi đầu trong công nghiệp hóa, hiện đại hóa và giữ vai trò nòng cốt trong một khối liên minh quan trọng.",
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
      "Khi nền kinh tế chuyển dịch theo hướng công nghiệp hóa, tỷ trọng của tôi có xu hướng giảm nhưng vai trò của tôi vẫn rất quan trọng.",
      "Tôi góp phần bảo đảm an ninh lương thực, phát triển kinh tế nông thôn và giữ gìn những giá trị văn hóa truyền thống.",
      "Tôi là lực lượng gắn bó trực tiếp với sản xuất nông nghiệp và giữ vai trò quan trọng trong xây dựng nông thôn mới."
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
      "Giá trị mà tôi tạo ra không chỉ được đo bằng sản phẩm vật chất mà còn bằng những đóng góp vào sự phát triển của tri thức và xã hội.",
      "Tôi góp phần nghiên cứu, sáng tạo, truyền bá và ứng dụng những thành tựu khoa học – công nghệ.",
      "Tôi là lực lượng lao động sáng tạo đặc biệt quan trọng trong phát triển kinh tế tri thức và công nghiệp hóa, hiện đại hóa."
    ],
    "explanation": "Đội ngũ trí thức tạo ra, truyền bá và ứng dụng tri thức, góp phần phát triển khoa học, công nghệ và đổi mới sáng tạo.",
    "image": "assets/03-tri-thuc.jpg",
    "imageAlt": "Hình ảnh minh họa nghiên cứu khoa học",
    "imageSource": "https://vietnamnet.vn/en/university-awards-up-to-vnd1-billion-for-scientists-with-international-patents-2405102.html",
    "imageCredit": ""
  },
  {
    "answer": "Đội ngũ doanh nhân Việt Nam",
    "hints": [
      "Sự phát triển của tôi gắn với quá trình đổi mới nền kinh tế và sự mở rộng của các thành phần kinh tế.",
      "Tôi góp phần huy động nguồn lực, thúc đẩy sản xuất, tạo việc làm và nâng cao năng lực cạnh tranh của nền kinh tế.",
      "Tôi là những người tổ chức, quản lý hoạt động kinh doanh, phát triển doanh nghiệp và góp phần tạo ra của cải cho xã hội."
    ],
    "explanation": "Đội ngũ doanh nhân tổ chức hoạt động kinh doanh, huy động nguồn lực, tạo việc làm và góp phần phát triển kinh tế.",
    "image": "assets/04-doanh-nhan.jpg",
    "imageAlt": "Cuộc gặp mặt đại diện doanh nghiệp nhân Ngày Doanh nhân Việt Nam",
    "imageSource": "https://baochinhphu.vn/thu-tuong-xay-dung-doi-ngu-doanh-nhan-lon-manh-trong-ky-nguyen-vuon-minh-cua-dan-toc-10224100411341894.htm",
    "imageCredit": ""
  },
  {
    "answer": "Phụ nữ Việt Nam",
    "hints": [
      "Tôi hiện diện trong nhiều giai cấp, tầng lớp và có những đóng góp quan trọng trong cả đời sống gia đình lẫn xã hội.",
      "Việc phát huy vai trò của tôi gắn liền với thực hiện bình đẳng giới, nâng cao trình độ và tạo cơ hội tham gia các lĩnh vực kinh tế, chính trị, văn hóa.",
      "Tôi là lực lượng có vai trò quan trọng trong lao động, xây dựng gia đình, nuôi dưỡng thế hệ tương lai và sự phát triển của đất nước."
    ],
    "explanation": "Phụ nữ là lực lượng xã hội hiện diện trong nhiều giai cấp, tầng lớp; đóng góp trong gia đình và các lĩnh vực của đời sống xã hội, không phải một giai cấp riêng biệt.",
    "image": "assets/05-phu-nu.jpg",
    "imageAlt": "Đại diện phụ nữ Việt Nam tại hội nghị đối thoại về bình đẳng giới và phát triển kinh tế – xã hội",
    "imageSource": "https://baochinhphu.vn/phu-nu-dong-gop-tich-cuc-trong-phat-trien-kinh-te-xa-hoi-102221015161808346.htm",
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
    const localNumber = index + 1;
    button.setAttribute('aria-label', `Vòng ${localNumber}`);
    const number = document.createElement('span');
    number.className = 'round-number';
    number.textContent = pad(localNumber);
    const label = document.createElement('span');
    label.className = 'round-name';
    label.textContent = `Danh tính ${pad(localNumber)}`;
    button.append(number, label);
    button.addEventListener('click', () => { deck.goTo(index); render(); });
    $('main-rounds').append(button);
    roundButtons.push(button);
  });

  function render() {
    const question = QUESTIONS[deck.roundIndex];
    const state = deck.current;
    const localNumber = deck.roundIndex + 1;
    $('round-label').textContent = `VÒNG ${pad(localNumber)} / ${pad(QUESTIONS.length)}`;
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
    $('next-btn').textContent = deck.roundIndex === QUESTIONS.length - 1 ? 'Chơi lại' : 'Vòng tiếp';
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
    } else if (/^[1-5]$/.test(key)) {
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

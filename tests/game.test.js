'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { RoundDeck, QUESTIONS, MAIN_ROUNDS } = require('../script.js');

const expectedQuestions = [
  [
    "Giai cấp công nhân Việt Nam",
    "Tôi gắn liền với sự phát triển của nền sản xuất hiện đại và có vai trò quan trọng trong quá trình chuyển đổi nền kinh tế.",
    "Tôi là lực lượng đi đầu trong công nghiệp hóa, hiện đại hóa và giữ vai trò nòng cốt trong một khối liên minh quan trọng.",
    "Tôi là giai cấp lãnh đạo cách mạng Việt Nam thông qua đội tiền phong là Đảng Cộng sản Việt Nam."
  ],
  [
    "Giai cấp nông dân Việt Nam",
    "Khi nền kinh tế chuyển dịch theo hướng công nghiệp hóa, tỷ trọng của tôi có xu hướng giảm nhưng vai trò của tôi vẫn rất quan trọng.",
    "Tôi góp phần bảo đảm an ninh lương thực, phát triển kinh tế nông thôn và giữ gìn những giá trị văn hóa truyền thống.",
    "Tôi là lực lượng gắn bó trực tiếp với sản xuất nông nghiệp và giữ vai trò quan trọng trong xây dựng nông thôn mới."
  ],
  [
    "Đội ngũ trí thức Việt Nam",
    "Giá trị mà tôi tạo ra không chỉ được đo bằng sản phẩm vật chất mà còn bằng những đóng góp vào sự phát triển của tri thức và xã hội.",
    "Tôi góp phần nghiên cứu, sáng tạo, truyền bá và ứng dụng những thành tựu khoa học – công nghệ.",
    "Tôi là lực lượng lao động sáng tạo đặc biệt quan trọng trong phát triển kinh tế tri thức và công nghiệp hóa, hiện đại hóa."
  ],
  [
    "Đội ngũ doanh nhân Việt Nam",
    "Sự phát triển của tôi gắn với quá trình đổi mới nền kinh tế và sự mở rộng của các thành phần kinh tế.",
    "Tôi góp phần huy động nguồn lực, thúc đẩy sản xuất, tạo việc làm và nâng cao năng lực cạnh tranh của nền kinh tế.",
    "Tôi là những người tổ chức, quản lý hoạt động kinh doanh, phát triển doanh nghiệp và góp phần tạo ra của cải cho xã hội."
  ],
  [
    "Phụ nữ Việt Nam",
    "Tôi hiện diện trong nhiều giai cấp, tầng lớp và có những đóng góp quan trọng trong cả đời sống gia đình lẫn xã hội.",
    "Việc phát huy vai trò của tôi gắn liền với thực hiện bình đẳng giới, nâng cao trình độ và tạo cơ hội tham gia các lĩnh vực kinh tế, chính trị, văn hóa.",
    "Tôi là lực lượng có vai trò quan trọng trong lao động, xây dựng gia đình, nuôi dưỡng thế hệ tương lai và sự phát triển của đất nước."
  ]
];

test('đúng 5 danh tính và 15 gợi ý theo nội dung mới', () => {
  assert.equal(MAIN_ROUNDS, 5);
  assert.equal(QUESTIONS.length, 5);
  assert.deepEqual(QUESTIONS.map(q => [q.answer, ...q.hints]), expectedQuestions);
  assert.match(QUESTIONS[4].explanation, /không phải một giai cấp riêng biệt/);
});

test('mở lần lượt 3 gợi ý và không thể vượt quá 3', () => {
  const deck = new RoundDeck();
  assert.deepEqual(deck.current, { hintCount: 0, revealed: false });
  for (let n = 1; n <= 3; n++) {
    assert.equal(deck.revealHint(), true);
    assert.equal(deck.current.hintCount, n);
  }
  assert.equal(deck.revealHint(), false);
  assert.equal(deck.current.hintCount, 3);
});

test('hiện đáp án theo điều khiển MC, vẫn có thể mở gợi ý để giải thích', () => {
  const deck = new RoundDeck();
  assert.equal(deck.revealAnswer(), true);
  assert.equal(deck.revealAnswer(), false);
  assert.equal(deck.revealHint(), true);
  assert.deepEqual(deck.current, { hintCount: 1, revealed: true });
});

test('chuyển qua đủ 5 vòng, chặn chỉ số không hợp lệ', () => {
  const deck = new RoundDeck();
  assert.equal(deck.previous(), false);
  for (let n = 1; n < 5; n++) {
    assert.equal(deck.next(), true);
    assert.equal(deck.roundIndex, n);
    assert.deepEqual(deck.current, { hintCount: 0, revealed: false });
  }
  assert.equal(deck.next(), false);
  for (const invalid of [-1, 5, 2.5, '2', NaN]) assert.equal(deck.goTo(invalid), false);
  assert.equal(deck.roundIndex, 4);
});

test('quay lại giữ đúng các thẻ đã mở của từng vòng, chơi lại xóa trạng thái', () => {
  const deck = new RoundDeck();
  deck.revealHint();
  deck.revealAnswer();
  deck.next();
  deck.revealHint();
  deck.revealHint();
  deck.previous();
  assert.deepEqual(deck.current, { hintCount: 1, revealed: true });
  deck.next();
  assert.deepEqual(deck.current, { hintCount: 2, revealed: false });
  deck.goTo(4);
  deck.reset();
  assert.equal(deck.roundIndex, 0);
  assert.ok(deck.rounds.every(r => r.hintCount === 0 && r.revealed === false));
  assert.equal('teams' in deck, false);
  assert.equal('remainingMs' in deck, false);
});

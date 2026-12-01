'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { RoundDeck, QUESTIONS, MAIN_ROUNDS } = require('../script.js');

const expectedQuestions = [
  [
    "Giai cấp công nhân Việt Nam",
    "Tôi là một lực lượng xã hội có vai trò quan trọng trong quá trình công nghiệp hóa, hiện đại hóa đất nước.",
    "Tôi đại diện cho phương thức sản xuất tiên tiến và giữ vai trò nòng cốt trong liên minh với các lực lượng xã hội khác.",
    "Tôi là giai cấp lãnh đạo cách mạng Việt Nam thông qua đội tiền phong là Đảng Cộng sản Việt Nam."
  ],
  [
    "Giai cấp nông dân Việt Nam",
    "Khi nền kinh tế phát triển và chuyển dịch cơ cấu, số lượng và tỷ trọng của tôi trong xã hội cũng có sự thay đổi.",
    "Tôi là một lực lượng quan trọng trong khối liên minh và góp phần bảo đảm sự phát triển ổn định của đất nước.",
    "Tôi gắn bó chủ yếu với hoạt động sản xuất nông nghiệp, đời sống nông thôn và xây dựng nông thôn mới."
  ],
  [
    "Đội ngũ trí thức Việt Nam",
    "Vai trò của tôi ngày càng quan trọng khi khoa học, công nghệ và đổi mới sáng tạo phát triển.",
    "Tôi góp phần tạo ra, truyền bá và ứng dụng tri thức vào các lĩnh vực của đời sống xã hội.",
    "Tôi là lực lượng lao động sáng tạo đặc biệt quan trọng trong xây dựng nền kinh tế tri thức và công nghiệp hóa, hiện đại hóa."
  ],
  [
    "Liên minh giai cấp công nhân, giai cấp nông dân và đội ngũ trí thức",
    "Tôi được hình thành từ sự hợp tác giữa các lực lượng xã hội có vị trí và vai trò khác nhau nhưng cùng hướng đến mục tiêu chung.",
    "Tôi góp phần tạo nên nền tảng chính trị – xã hội vững chắc cho công cuộc xây dựng chủ nghĩa xã hội.",
    "Tôi là sự liên kết giữa ba lực lượng tiêu biểu: người lao động công nghiệp, người sản xuất nông nghiệp và người lao động trí óc."
  ],
  [
    "Liên minh về kinh tế",
    "Tôi giúp các giai cấp, tầng lớp trong khối liên minh gắn kết thông qua những lợi ích thiết thực.",
    "Tôi được thực hiện thông qua hợp tác sản xuất, phát triển các ngành và ứng dụng khoa học, kỹ thuật.",
    "Tôi hướng đến đáp ứng nhu cầu, lợi ích vật chất và xây dựng cơ sở vật chất – kỹ thuật cho chủ nghĩa xã hội."
  ],
  [
    "Liên minh về chính trị",
    "Tôi giúp các lực lượng trong xã hội thống nhất về mục tiêu và định hướng phát triển đất nước.",
    "Tôi góp phần củng cố sự đoàn kết, ổn định và sức mạnh của hệ thống chính trị.",
    "Tôi hướng đến bảo vệ chế độ chính trị, giữ vững độc lập dân tộc và định hướng đi lên chủ nghĩa xã hội."
  ],
  [
    "Liên minh về văn hóa – xã hội",
    "Tôi hướng đến việc nâng cao chất lượng cuộc sống, không chỉ quan tâm đến tăng trưởng kinh tế.",
    "Tôi chú trọng thu hẹp khoảng cách giàu nghèo, nâng cao chất lượng nguồn nhân lực và thực hiện các chính sách xã hội.",
    "Tôi gắn phát triển văn hóa với tiến bộ, công bằng xã hội, chăm sóc sức khỏe và bảo đảm an sinh xã hội."
  ],
  [
    "Cơ cấu xã hội – giai cấp",
    "Tôi phản ánh sự tồn tại và mối quan hệ giữa những nhóm người có vị trí khác nhau trong xã hội.",
    "Sự biến đổi của tôi gắn liền với sự biến đổi của cơ cấu kinh tế trong thời kỳ quá độ lên chủ nghĩa xã hội.",
    "Tôi là hệ thống các giai cấp, tầng lớp cùng những quan hệ về sở hữu tư liệu sản xuất, tổ chức quản lý sản xuất và địa vị chính trị – xã hội."
  ]
];

test('giữ nguyên 8 đáp án và 24 gợi ý, chia 5 vòng chính và 3 vòng phụ', () => {
  assert.equal(MAIN_ROUNDS, 5);
  assert.equal(QUESTIONS.length, 8);
  assert.deepEqual(QUESTIONS.map(q => [q.answer, ...q.hints]), expectedQuestions);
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

test('chuyển vòng qua đủ 5 chính và 3 phụ, chặn chỉ số không hợp lệ', () => {
  const deck = new RoundDeck();
  assert.equal(deck.previous(), false);
  for (let n = 1; n < 8; n++) {
    assert.equal(deck.next(), true);
    assert.equal(deck.roundIndex, n);
    assert.deepEqual(deck.current, { hintCount: 0, revealed: false });
  }
  assert.equal(deck.next(), false);
  for (const invalid of [-1, 8, 2.5, '2', NaN]) assert.equal(deck.goTo(invalid), false);
  assert.equal(deck.roundIndex, 7);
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
  deck.goTo(7);
  deck.reset();
  assert.equal(deck.roundIndex, 0);
  assert.ok(deck.rounds.every(r => r.hintCount === 0 && r.revealed === false));
  assert.equal('teams' in deck, false);
  assert.equal('remainingMs' in deck, false);
});

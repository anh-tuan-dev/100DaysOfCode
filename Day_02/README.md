# Day 02 — Valid Parentheses (Kiểm tra Chuỗi Dấu ngoặc Hợp lệ)

Mục tiêu của Ngày 2 là hiểu rõ cấu trúc dấu ngoặc, áp dụng cấu trúc dữ liệu Stack và triển khai lời giải hiệu quả cho bài toán Valid Parentheses bằng TypeScript. Tài liệu này mô tả đề bài, cách tiếp cận, cách chạy mã và các bài học cần rút ra.

## Tổng quan

- Bài tập chính: Valid Parentheses (Chuỗi dấu ngoặc hợp lệ)
- Ngôn ngữ: TypeScript
- File chính: `Day_02/Valid_Parentheses.ts`

## Mục tiêu của ngày

1. Nắm vững cách dùng Stack để kiểm tra cặp dấu ngoặc khớp nhau.
2. Hiểu rõ các trường hợp biên như chuỗi rỗng, ký tự không phải ngoặc, độ dài lẻ.
3. Viết lời giải đúng và tối ưu với độ phức tạp thời gian O(n).
4. Ghi lại tài liệu (README) để theo dõi tiến trình.

## Đề bài: Valid Parentheses

Mô tả:

- Cho một chuỗi `s` chỉ bao gồm các ký tự `'('`, `')'`, `'{'`, `'}'`, `'['`, `']'`.
- Hãy xác định xem chuỗi có hợp lệ hay không.

Một chuỗi hợp lệ khi và chỉ khi:

- Mọi dấu ngoặc mở đều được đóng bằng đúng loại ngoặc.
- Dấu ngoặc đóng phải xuất hiện theo đúng thứ tự (LIFO).

Ví dụ:

- Input: `s = "()[]{}"` -> Output: `true`
- Input: `s = "(]"` -> Output: `false`
- Input: `s = "([)]"` -> Output: `false`
- Input: `s = "{[]}"` -> Output: `true`

## Phân tích và cách tiếp cận

1. Quan sát: tình huống “đóng theo thứ tự ngược với mở” gợi ý dùng Stack (LIFO).
2. Duyệt từng ký tự `char` trong chuỗi:
   - Nếu là dấu mở `(`, `{`, `[`: đẩy dấu đóng tương ứng vào Stack (ví dụ gặp `(` thì đẩy `)`).
   - Nếu là dấu đóng: pop phần tử trên đỉnh Stack và so sánh với `char`. Nếu không trùng -> chuỗi không hợp lệ.
3. Sau khi duyệt hết chuỗi, nếu Stack rỗng -> hợp lệ; ngược lại -> không hợp lệ.

Lợi ích khi đẩy “dấu đóng kỳ vọng” vào Stack thay vì đẩy dấu mở: khi gặp dấu đóng, chỉ cần so sánh trực tiếp với đỉnh Stack, giúp mã ngắn gọn và rõ ràng.

## Mô tả file `Day_02/Valid_Parentheses.ts`

- Hàm chính: `function isValid(s: string): boolean`
- Triển khai:
  - Từ điển ánh xạ: `{"(": ")", "{": "}", "[": "]"}` để biết cặp ngoặc tương ứng.
  - Stack lưu “ký tự đóng kỳ vọng” theo thứ tự.
  - Duyệt chuỗi và kiểm tra khớp.
- Trả về `true` nếu hợp lệ, `false` nếu không.

## Cách chạy và kiểm thử

Có vài cách để chạy file TypeScript trong môi trường local (giống Ngày 1):

1. Biên dịch sang JavaScript rồi chạy bằng Node.js:

   - `npx tsc Day_02/Valid_Parentheses.ts --target ES2018 --module commonjs`
   - `node Day_02/Valid_Parentheses.js`

2. Dùng `ts-node` để chạy trực tiếp:

   - `npx ts-node Day_02/Valid_Parentheses.ts`

3. Gợi ý script trong `package.json` (nếu bạn đang dùng dự án chung):
   - "build": "tsc",
   - "start:day2": "node ./Day_02/Valid_Parentheses.js" (sau khi build)

Ví dụ test nhanh (kỳ vọng):

- Input: `"()[]{}"` -> Output: `true`
- Input: `"([)]"` -> Output: `false`
- Input: `"{[]}"` -> Output: `true`
- Input: `"(]"` -> Output: `false`

## Kiểm tra tính đúng đắn và các trường hợp biên

- Chuỗi rỗng: thường được coi là hợp lệ (Stack rỗng -> true).
- Độ dài lẻ: chắc chắn không hợp lệ (không cần tối ưu hóa này nếu dùng Stack, nhưng là nhận xét hữu ích).
- Ký tự không phải ngoặc: tuỳ yêu cầu đề bài; với triển khai hiện tại, nếu gặp ký tự lạ sẽ khiến so khớp sai -> trả `false` (an toàn theo tinh thần đề gốc LeetCode vì input chuẩn chỉ gồm ngoặc).
- Chuỗi có nhiều cấp lồng nhau: `"([{}])"` -> `true`.
- Các cặp sai thứ tự: `"([)]"` -> `false`.

## Phân tích độ phức tạp

- Thời gian: O(n) — duyệt chuỗi một lần, mỗi ký tự push/pop tối đa một lần.
- Bộ nhớ: O(n) — Stack có thể chứa tới n/2 phần tử trong trường hợp xấu nhất.

## Ghi chú thực hành

- Ưu tiên dùng ánh xạ và đẩy “dấu đóng kỳ vọng” để đơn giản hoá kiểm tra.
- Đặt tên biến rõ nghĩa (`stack`, `expectedClosing`, `map`) để mã dễ đọc.
- Có thể bổ sung test đơn vị (Jest/Mocha) nếu mở rộng luyện tập.

## Tài liệu tham khảo

- LeetCode — Valid Parentheses (`https://leetcode.com/problems/valid-parentheses/`)
- TypeScript docs — `https://www.typescriptlang.org/`

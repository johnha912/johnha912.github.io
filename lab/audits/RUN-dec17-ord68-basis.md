# ORDINAL 68 — SIX-PRODUCT TEST: the regulatory basis

Read Dec 17, 2026, from official signed texts on the Government's Công báo file server
(`datafiles.chinhphu.vn`, `g7.cdnchinhphu.vn`), the ministry's own site (`mae.gov.vn`) and one
provincial government posting. This file holds what artifacts (a), (b) and (c) are built FROM.
The per-product attempts are in `RUN-dec17-ord68-results.md`.

## The instruments

| Instrument | Date | Effect | What it does here |
|---|---|---|---|
| **TT 27/2026/TT-BNNMT** | signed 30 Jun 2026 | in force 1 Jul 2026 | Issues the medium-risk list (Phụ lục I) and the high-risk list (Phụ lục II) for BNNMT's sector. 8 articles, 83 pp. Gazette 411, 18/07/2026. |
| **TT 44/2026/TT-BNNMT** | signed 9 Oct 2026 | in force 9 Oct 2026, same day | Amends 27/2026. Four articles. |
| **TT 14/2026/TT-BKHCN** | 9 Apr 2026 | in force 25 May 2026 | The conformity-declaration procedure itself. Repeals TT 28/2012, 02/2017 and 04/2025/TT-BKHCN. Issued by the **Ministry of Science and Technology**, not BNNMT. **Downloaded and read in full tonight**: 455,030 bytes, PDF 1.7, sha256 `0e16495e6820299fb1e67b572f9a32be0eb666c1f8c5ea5808630ec609edc821` (`sha256sum` on the bytes as received), text extracted with `pdftotext -layout` to 1,191 lines, Phụ lục I–V present. The PDF itself was deleted after extraction under the custodial rule below; the hash is what remains checkable. |
| **TT 86/2025/TT-BNNMT** | 31 Dec 2025 | QCVN 106 in force 30 Jun 2026 | Issues QCVN 106:2025/BNNMT for fertilizer quality and repeals QCVN 01-189:2019/BNNPTNT from that date. Điều 3 carries the transition artifact (a) relies on for P5 and P6. **Not opened by me**; taken from the sampling pass's reading of the official PDF at `datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/86-bnnmt.pdf`. |
| **QCVN 01-189:2019/BNNPTNT** | — | repealed 30 Jun 2026, transition open | The superseded fertilizer regulation a product may keep declaring under until its circulation decision expires. **Not opened**; known only through TT 86/2025's Điều 2 and Điều 3 as reported above. |
| **Luật 21/2026/QH16** | passed 24 Aug 2026 | **in force 1 Jan 2027** | Amends ten agriculture and environment laws. |

## What Phụ lục I actually says

Columns: `TT | Tên sản phẩm/hàng hóa | Mã HS | Quy chuẩn kỹ thuật áp dụng | Yêu cầu quản lý chất lượng tương ứng`.

- **Row 2 — Phân bón** (fertilizer), sub-rows 2.1–2.5.x by HS 31.01–3105. QCVN **106:2025/BNNMT**.
- **Row 3 — Thức ăn chăn nuôi** (animal feed). 3.1 complete compound feed (3.1.1 poultry HS
  2309.90.11; 3.1.2 pig 2309.90.12; 3.1.3 dog and cat 2309.10; 3.1.4 other), 3.2 concentrate.
  QCVN **01-183:2016/BNNPTNT** as amended by **01-183:2024**, and **01-190:2020** with Sửa đổi 1:2021.
- **Row 5 — Thức ăn thủy sản** (aquafeed). 5.1 raw materials; **5.2 finished feed** (hỗn hợp, chất
  bổ sung, tươi sống) — HS 2309.90.13 shrimp complete feed, 2309.90.19 other complete feed.
  QCVN **93:2025/BNNMT** (compound), **94:2025** (supplements), **100:2025** (fresh live).

All three categories are **medium risk**. Phụ lục II (high risk) holds only plant-protection
products and, since TT 44, narcotic-containing veterinary drugs and attenuated vaccines.

## What TT 44/2026 changed, exactly

Điều 3.2 is the row-5.2 amendment: in the quality-management column, *"đối với nguyên liệu sản
xuất trong nước"* → *"đối với sản phẩm sản xuất trong nước"*, and *"đối với nguyên liệu nhập
khẩu"* → *"đối với sản phẩm nhập khẩu"*. As issued on 30 June the row said **raw material** for
both legs although the row itself covers finished feed — a drafting mismatch. The amendment makes
**method 5 apply to finished aquafeed produced domestically** and method 7 to imported product.
It is a phrase substitution, not a new row. This is the row the spec required the sample to reach.

## The four permitted bases for a declaration — TT 14/2026, Điều 11.2

> a) conformity certification by a **designated** body (tổ chức chứng nhận được chỉ định);
> b) conformity certification by an **accredited** body (được công nhận);
> c) **self-assessment** by the organisation or individual, on the test results of an accredited
> or designated testing organisation;
> d) conformity assessment by a recognised international, regional or foreign body.

Điều 11.1: *"Công bố hợp quy là hoạt động bắt buộc."*

**Per category, all medium risk:**

| Category | Self-assessment allowed | Certifying body if certified | Third-party certification mandatory |
|---|---|---|---|
| Animal feed | **yes** | designated **or** accredited | **no** |
| Aquafeed | **yes** | accredited | **no** |
| Fertilizer | **yes** | accredited **or** designated | **no** |

Assessment methods: feed — method 5 domestic, 7 imported; aquafeed — 5 domestic, 7 imported (as
corrected by TT 44); fertilizer — methods 5 and 7.

**This qualifies ordinal 68's own kill line**, which reads: *"The circular that creates the duty
reserves the certification to accredited bodies, so the operator sells only the wrapper."* True of
the certification route; the self-assessment route exists alongside it and is open to the
producer. The kill's conclusion survives — the operator can neither run the test nor sign the
certificate — but the premise as compressed is narrower than the regulation. The record already
knew this: the spec's artifact (b) names both routes. Recorded here so the compression is not
mistaken for a finding.

## What the declaration file must contain — TT 14/2026, Điều 13 and Điều 14.5

**Filing (Điều 13):** the registration form at **Phụ lục IV**, listing in full every mandatory
QCVN that applies, signed by the declarant; registered through the **Cơ sở dữ liệu quốc gia về
tiêu chuẩn, đo lường, chất lượng**, which returns a confirmation code. Attachments: either the
electronic conformity certificate, **or** the self-assessment report at **Phụ lục V** together
with the **electronic copy of the test report** from an accredited or designated laboratory.

**The self-assessment file the declarant retains (Điều 14.5(c)):**
1. general description — function, use, composition, basic technical parameters, design
   documents, diagrams, photographs, label, packaging — and the production process or quality
   management system;
2. a report on test methods and results against the QCVN's requirements, **with a copy of the
   test report** from an accredited, designated or recognised laboratory;
3. a quality-control and periodic-surveillance plan (frequency, methods, maintenance measures);
4. anything else the QCVN requires;
5. the signed self-assessment report.

Điều 14 also requires public announcement (kh.1), continuous maintenance with periodic testing
(kh.2), annual conformity-mark usage reporting to the certification body (kh.3), and
**re-declaration** on any change to the QCVN, to the registered content, or to the product's
features or uses (kh.7).

**Validity.** No validity period is stated for the declaration itself. The **certificate** behind
it is time-limited (Phụ lục II): method 5 — **maximum 5 years**, conditional on surveillance, with
first surveillance ≤12 months and, **for medium-risk goods, subsequent surveillance ≤24 months**;
method 7 — valid for the specific lot only, no surveillance. This is what the "expiry" field of
artifact (c) must be built from.

## The January 1, 2027 law

**Luật 21/2026/QH16**, passed 24 Aug 2026, in force **1 Jan 2027**, amending ten laws: Trồng trọt,
Bảo vệ và kiểm dịch thực vật, Chăn nuôi, Thú y, Thủy sản, Địa chất và khoáng sản, Tài nguyên
nước, Thủy lợi, Khí tượng thủy văn, Đê điều. Confirmed from three official consolidated texts
(VBHN 148, 151, 152/2026) and from TT 44/2026's own legal basis.

**Does it remove conformity declaration for feed or fertilizer? On the evidence, no — and the
dates do not line up the way the entry's verdict implies.**

- **Feed:** the phrase *"và công bố hợp quy (nếu có)"* was struck from the Livestock Law's Điều 32
  and Điều 49 by **Luật 146/2025/QH15**, effective **1 January 2026** — a year earlier, by a
  different law. What Luật 21/2026 does (khoản 4 Điều 3) is rewrite Điều 33 so feed products are
  **self-declared on the Ministry's portal**: *"sản phẩm thức ăn chăn nuôi do tổ chức, cá nhân sản
  xuất, kinh doanh tự công bố, tự thay đổi thông tin trên Cổng thông tin điện tử của Bộ Nông
  nghiệp và Môi trường."* That is product-**information** self-declaration, a different procedure
  from conformity declaration.
- **Fertilizer:** Luật Trồng trọt Điều 50 carries no conformity-declaration duty to remove, and no
  Luật 21/2026 footnote touches conformity. Its one "công bố hợp chuẩn, hợp quy" duty, Điều
  35.2(b), is for **seed**, and Luật 21/2026 leaves it alone.
- The duty for all three categories rests on the Law on Standards and Technical Regulations, the
  Law on Product and Goods Quality and TT 27/2026's Phụ lục I. **Luật 21/2026 amends none of them.**

**The "forty procedures" figure is press reporting, not the enacted text.** Nhân Dân and VnEconomy,
24 Aug 2026, report 40 procedures cut, 12 simplified and 40 business conditions cut. A
chinhphu.vn policy article headlines "80", which is 40 + 40, not 80 procedures. The law's own
Công báo PDF could not be retrieved and **no article-by-article list of the forty exists in
anything that could be read**, so it cannot be checked whether any conformity procedure is among
them. Ordinal 68's verdict treats this law as a kill; on tonight's reading it is not shown to
touch the duty at all, and the one instrument that did cut the feed phrase took effect in
January 2026.

## Gaps, stated

1. **Luật 21/2026/QH16's own operative text.** Number, title, passage and effect confirmed from
   three official consolidated texts; the Công báo PDF itself 404s on every pattern tried. The
   40/12/40 counts rest on press reporting.
2. **Whether the forty cut procedures include any feed or fertilizer conformity procedure.** The
   conclusion above is inferred from the consolidated Livestock and Cultivation Law footnotes, not
   from a schedule. No such schedule was found.
3. **Nghị định 22/2026/NĐ-CP and 37/2026/NĐ-CP** full texts — thuvienphapluat returned 403, no
   Công báo PDF found. Everything in §"what the file must contain" rests on TT 14/2026, read in
   full, which is issued under both.
4. **Công báo originals of QCVN 01-190:2020 and Sửa đổi 1:2021** were not opened; titles and dates
   come from the ministry's consolidated text and from secondary records. In-force status is
   inferred from TT 27/2026 citing them as applicable. **This bears directly on the result:**
   artifact (a) is scored COMPLETE for P1 and P2 against exactly these standards, so two of the
   six clean tier sheets rest on an in-force status that was inferred rather than read.
5. ~~Phụ lục IV and Phụ lục V of TT 14/2026 were located by article but their fields were not
   transcribed.~~ **Corrected the same night, before this file shipped.** That sentence recorded
   the sampling pass's position, not mine. The circular was downloaded, hashed and text-extracted
   here, and **both annexes were read in full and transcribed field by field** (pp. 31–33 of the
   extraction). The field-by-field mapping is in `RUN-dec17-ord68-results.md`. The gap as written
   would have left tonight's largest claim resting on annexes this file said were unread.
6. Whether any instrument after TT 44/2026 further amends TT 27/2026 was checked for and not
   found, but BNNMT's late-2026 circular list was not enumerated.

---

## Custody of the source material

Everything fetched for this run — the circular PDF, the registry responses, the producer pages
and the local source trees — was **deleted** after the findings above were written, not redacted.
A redactor's backup is a second copy of the hazard, and this run holds a possible-non-compliance
finding against six identified products. What survives is this file, the results file, and the
hash above. The deletion covers the harness's own cached tool results as well as the working
directory. Anything a later reader needs to re-verify must be re-fetched from the public source,
which is the point: nothing here depends on a private copy.

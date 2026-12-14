/* Practice sets P0–P2, built from the instructor's study advice (Dec 13). Same shape as exams.js. Math is LaTeX for KaTeX. */
window.PRACTICE = [
 {
  "id": "p0",
  "practice": "P0",
  "title": "Quiz variations",
  "minutes": 150,
  "note": "Each problem changes one Quiz 1–6 question: a different loss or activation, new words and costs, new counts, more negatives, a mask. Do this set first.",
  "problems": [
   {
    "sec": "s1",
    "title": "Quiz 1, four ways: swap the loss and the output",
    "q": "Quiz 1 asked for the softmax + cross-entropy gradient. Here the loss and the output change; the method does not. Use the template $\\delta = \\frac{\\partial\\mathcal L}{\\partial z}$, then $\\frac{\\partial\\mathcal L}{\\partial w} = \\delta\\,x$ (vector $w$) or $\\frac{\\partial\\mathcal L}{\\partial W} = \\delta\\,x^\\top$ (matrix $W$).",
    "pts": 25,
    "parts": [
     {
      "q": "Binary: $\\hat y = \\sigma(z)$ with $z = w^\\top x + b$, and binary cross-entropy $\\mathcal L = -[y\\log\\hat y + (1-y)\\log(1-\\hat y)]$. Derive $\\delta = \\frac{\\partial\\mathcal L}{\\partial z}$, then $\\frac{\\partial\\mathcal L}{\\partial w}$ and $\\frac{\\partial\\mathcal L}{\\partial b}$.",
      "pts": 5,
      "a": "$$\\frac{\\partial\\mathcal L}{\\partial\\hat y} = -\\frac{y}{\\hat y} + \\frac{1-y}{1-\\hat y} = \\frac{\\hat y - y}{\\hat y(1-\\hat y)}$$ Multiply by $\\sigma'(z) = \\hat y(1-\\hat y)$: $$\\delta = \\hat y - y$$ $$\\frac{\\partial\\mathcal L}{\\partial w} = (\\hat y - y)\\,x \\qquad \\frac{\\partial\\mathcal L}{\\partial b} = \\hat y - y$$ Same shape of answer as Quiz 1: softmax + CE and sigmoid + BCE both give “prediction minus label”."
     },
     {
      "q": "Same model, but the loss is $\\mathcal L = \\frac12(\\hat y - y)^2$. Derive $\\delta$ and $\\frac{\\partial\\mathcal L}{\\partial w}$. Then repeat with a $\\tanh$ output, $\\hat y = \\tanh(z)$.",
      "pts": 6,
      "a": "Sigmoid: $$\\delta = (\\hat y - y)\\,\\hat y(1-\\hat y) \\qquad \\frac{\\partial\\mathcal L}{\\partial w} = (\\hat y - y)\\,\\hat y(1-\\hat y)\\,x$$ Tanh ($\\tanh' = 1-\\tanh^2$): $$\\delta = (\\hat y - y)(1-\\hat y^2) \\qquad \\frac{\\partial\\mathcal L}{\\partial w} = (\\hat y - y)(1-\\hat y^2)\\,x$$ Trap: without the $\\frac12$ every gradient gets a factor 2."
     },
     {
      "q": "Take $y = 1$ and $z = -4$, so $\\hat y = \\sigma(-4)\\approx 0.018$. Compute $\\delta$ under BCE and under MSE. Which loss trains faster here, and why?",
      "pts": 4,
      "a": "BCE: $\\delta = 0.018 - 1 = \\mathbf{-0.982}$. MSE: $\\delta = (-0.982)(0.018)(0.982)\\approx\\mathbf{-0.017}$, about 56 times smaller. The model is confidently wrong, and the extra factor $\\hat y(1-\\hat y)$ in MSE is close to 0 when the sigmoid saturates, so MSE barely moves the weights. BCE cancels that factor, which is why classifiers use it."
     },
     {
      "q": "Multi-class, softmax output, but with squared error: $\\mathcal L = \\frac12\\|\\hat y - y\\|^2$, $\\hat y = \\text{softmax}(z)$. Use the softmax Jacobian $J = \\text{diag}(\\hat y) - \\hat y\\hat y^\\top$ to derive $\\frac{\\partial\\mathcal L}{\\partial z}$. Check it on $K = 2$, $z = [0, 0]$, $y = [1, 0]$.",
      "pts": 5,
      "a": "$$\\frac{\\partial\\mathcal L}{\\partial z} = J^\\top(\\hat y - y) = \\hat y\\odot(\\hat y - y) - \\hat y\\,\\big(\\hat y^\\top(\\hat y - y)\\big)$$ ($J$ is symmetric). Component $k$: $\\hat y_k\\big[(\\hat y_k - y_k) - \\sum_j \\hat y_j(\\hat y_j - y_j)\\big]$. It is <b>not</b> $\\hat y - y$; only cross-entropy gives that clean form. Check: $\\hat y = [0.5, 0.5]$, $\\hat y - y = [-0.5, 0.5]$, $\\hat y^\\top(\\hat y - y) = 0$, so $\\delta = [-0.25, 0.25]$ (with CE it would be $[-0.5, 0.5]$). Then $\\frac{\\partial\\mathcal L}{\\partial W} = \\delta\\,x^\\top$ as before."
     },
     {
      "q": "Back to softmax + CE, now with L2: $\\mathcal L = -y^\\top\\log\\hat y + \\frac\\lambda2\\|W\\|_F^2$. Give $\\frac{\\partial\\mathcal L}{\\partial W}$ for one example, then for a batch $X\\in\\mathbb R^{N\\times d}$ with predictions $\\hat Y, Y\\in\\mathbb R^{N\\times K}$ (mean loss), and the update rule.",
      "pts": 5,
      "a": "One example: $$\\frac{\\partial\\mathcal L}{\\partial W} = (\\hat y - y)\\,x^\\top + \\lambda W\\in\\mathbb R^{K\\times d}$$ Batch: $$\\frac{\\partial\\mathcal L}{\\partial W} = \\frac1N(\\hat Y - Y)^\\top X + \\lambda W$$ ($K\\times N$ times $N\\times d$ gives $K\\times d$). Update: $W\\leftarrow W - \\eta\\big[\\frac1N(\\hat Y - Y)^\\top X + \\lambda W\\big]$. Check the shape before you write the transpose."
     }
    ]
   },
   {
    "sec": "s4",
    "title": "Quiz 2 with new words and new costs",
    "q": "Quiz 2 used intention → execution. Here the words, the substitution cost and the scoring weight change. Recurrence as in class: $D(i,j) = \\min\\{D(i-1,j)+1,\\ D(i,j-1)+1,\\ D(i-1,j-1)+c_{ij}\\}$, $D(i,0) = i$, $D(0,j) = j$.",
    "pts": 18,
    "parts": [
     {
      "q": "Source “lead”, target “deal”, insertion 1, deletion 1, substitution 2. Fill the full table $D(i,j)$ and give $D(4,4)$.",
      "pts": 6,
      "a": "$$\\begin{array}{c|ccccc} & \\# & d & e & a & l\\\\ \\hline \\# & 0 & 1 & 2 & 3 & 4\\\\ l & 1 & 2 & 3 & 4 & 3\\\\ e & 2 & 3 & 2 & 3 & 4\\\\ a & 3 & 4 & 3 & 2 & 3\\\\ d & 4 & 3 & 4 & 3 & \\mathbf{4}\\\\\\end{array}$$$D(4,4) = \\mathbf 4$. One path: substitute l→d (2), “ea” matches, substitute d→l (2). Deleting and inserting costs the same 2 per letter, so several paths tie at 4."
     },
     {
      "q": "Same words, but substitution now costs 1 (Levenshtein). Fill the table again. Why does the answer drop by exactly half here?",
      "pts": 4,
      "a": "$$\\begin{array}{c|ccccc} & \\# & d & e & a & l\\\\ \\hline \\# & 0 & 1 & 2 & 3 & 4\\\\ l & 1 & 1 & 2 & 3 & 3\\\\ e & 2 & 2 & 1 & 2 & 3\\\\ a & 3 & 3 & 2 & 1 & 2\\\\ d & 4 & 3 & 3 & 2 & \\mathbf{2}\\\\\\end{array}$$$D(4,4) = \\mathbf 2$. The best path uses only two substitutions, so halving the substitution cost halves the total. That is not true in general: when a path uses insertions or deletions, those keep cost 1."
     },
     {
      "q": "Recompute Quiz 2's $D(9,9)$ for intention → execution with substitution cost 1. Give only the final value and one alignment.",
      "pts": 4,
      "a": "$$\\begin{array}{c|cccccccccc} & \\# & e & x & e & c & u & t & i & o & n\\\\ \\hline \\# & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9\\\\ i & 1 & 1 & 2 & 3 & 4 & 5 & 6 & 6 & 7 & 8\\\\ n & 2 & 2 & 2 & 3 & 4 & 5 & 6 & 7 & 7 & 7\\\\ t & 3 & 3 & 3 & 3 & 4 & 5 & 5 & 6 & 7 & 8\\\\ e & 4 & 3 & 4 & 3 & 4 & 5 & 6 & 6 & 7 & 8\\\\ n & 5 & 4 & 4 & 4 & 4 & 5 & 6 & 7 & 7 & 7\\\\ t & 6 & 5 & 5 & 5 & 5 & 5 & 5 & 6 & 7 & 8\\\\ i & 7 & 6 & 6 & 6 & 6 & 6 & 6 & 5 & 6 & 7\\\\ o & 8 & 7 & 7 & 7 & 7 & 7 & 7 & 6 & 5 & 6\\\\ n & 9 & 8 & 8 & 8 & 8 & 8 & 8 & 7 & 6 & \\mathbf{5}\\\\\\end{array}$$$D(9,9) = \\mathbf 5$ (8 with substitution 2). One alignment: delete i, n→e, t→x, e = e, insert c, n→u, “tion” matches: $1+1+1+1+1 = 5$."
     },
     {
      "q": "Autocorrect. Observed “teh”. Candidates and LM probabilities: the 0.05, tea 0.001, ten 0.002, tech 0.0001. Substitution 2. Score $= \\text{ED} - \\log_{10}P(w)$ ($\\log_{10}5\\approx0.7$, $\\log_{10}2\\approx0.3$). Which word wins? Then change the score to $3\\cdot\\text{ED} - \\log_{10}P(w)$: which word wins now?",
      "pts": 4,
      "a": "Edit distances: the 2 (insert h, delete h; two substitutions would cost 4), tea 2, ten 2, tech 1 (insert c). Scores: the $2 + 1.3 = \\mathbf{3.3}$, tea $2 + 3 = 5$, ten $2 + 2.7 = 4.7$, tech $1 + 4 = 5$ → <b>the</b>. With $3\\cdot$ED: the $6 + 1.3 = 7.3$, tea $9$, ten $8.7$, tech $3 + 4 = \\mathbf 7$ → <b>tech</b>. Weighting the edit distance more favors the closest spelling over the most common word."
     }
    ]
   },
   {
    "sec": "s5",
    "title": "Quiz 3 with new counts",
    "q": "Quiz 3 used “the cat sat” and the New York corpus. Maximum likelihood unless stated.",
    "pts": 24,
    "parts": [
     {
      "q": "Word-level BPE. Corpus: san_francisco_bay, san_francisco_giants, the_san_francisco_bay. (1) Initial vocabulary. (2) Pair counts and the first merge. (3) Second merge. (4) Final vocabulary size and the tokenization of each line.",
      "pts": 6,
      "a": "(1) {san, francisco, bay, giants, the}: 5 tokens. (2) (san, francisco) 3, (francisco, bay) 2, (francisco, giants) 1, (the, san) 1 → merge <b>san_francisco</b>. (3) Recount: (san_francisco, bay) 2, (san_francisco, giants) 1, (the, san_francisco) 1 → merge <b>san_francisco_bay</b>. (4) $5 + 2 = 7$ tokens. Lines: [san_francisco_bay]; [san_francisco] [giants]; [the] [san_francisco_bay]. Trap: always recount after each merge; the old counts are stale."
     },
     {
      "q": "Sentence “the dog barked”. Counts: Count(the) = 200, Count(the, dog) = 10, Count(dog) = 40, Count(dog, barked) = 8, Count(the, dog, barked) = 4, Count(barked) = 16, total tokens $N = 10{,}000$. (1) Bigram $P(\\text{barked}\\mid\\text{dog})$. (2) Trigram $P(\\text{barked}\\mid\\text{the, dog})$. (3) Unigram $P(\\text{barked})$. (4) Interpolate with $\\lambda_3 = 0.6$, $\\lambda_2 = 0.3$, $\\lambda_1 = 0.1$.",
      "pts": 8,
      "a": "(1) $\\frac{8}{40} = \\mathbf{0.2}$. (2) $\\frac{4}{10} = \\mathbf{0.4}$. (3) $\\frac{16}{10000} = \\mathbf{0.0016}$. (4) $0.6(0.4) + 0.3(0.2) + 0.1(0.0016) = 0.24 + 0.06 + 0.00016 = \\mathbf{0.30016}$. The lambdas must sum to 1; they are tuned on held-out data, not training data."
     },
     {
      "q": "Add-$k$ smoothing with $k = 0.5$ and $V = 1000$. (1) Smoothed $P(\\text{barked}\\mid\\text{dog})$. (2) Smoothed probability of an unseen bigram after “dog”. (3) Compare with add-one.",
      "pts": 6,
      "a": "$$P = \\frac{C + k}{C(\\text{dog}) + kV}$$ (1) $\\frac{8 + 0.5}{40 + 500} = \\frac{8.5}{540}\\approx\\mathbf{0.0157}$. (2) $\\frac{0.5}{540}\\approx\\mathbf{0.00093}$. (3) Add-one: $\\frac{9}{1040}\\approx0.0087$ and $\\frac{1}{1040}\\approx0.00096$. Smaller $k$ takes less mass away from seen bigrams, but with $V = 1000$ and only 40 observations of “dog”, both drag 0.2 down a lot."
     },
     {
      "q": "A model assigns these probabilities to the 4 tokens of a test sentence: $\\frac12, \\frac14, \\frac18, \\frac14$. Compute the perplexity.",
      "pts": 4,
      "a": "$$P(W) = \\frac12\\cdot\\frac14\\cdot\\frac18\\cdot\\frac14 = \\frac{1}{256}$$ $$\\text{PP} = P(W)^{-1/4} = 256^{1/4} = \\mathbf 4$$ Read it as: the model is as unsure as a fair 4-way choice at each token."
     }
    ]
   },
   {
    "sec": "s6",
    "title": "Quiz 4 with $k = 2$ negatives",
    "q": "Quiz 4 derived negative sampling with $k = 1$. Same logic, more negatives and numbers. $\\sigma(0) = 0.5$, $\\ln 2\\approx0.693$.",
    "pts": 16,
    "parts": [
     {
      "q": "One positive pair (center $w$, context $c$) and $k = 2$ negatives $n_1, n_2$. Write the skip-gram negative sampling objective $J$ to maximize, and give the label $y$ of each of the 3 samples.",
      "pts": 4,
      "a": "$$J = \\log\\sigma(v_c^\\top v_w) + \\log\\sigma(-v_{n_1}^\\top v_w) + \\log\\sigma(-v_{n_2}^\\top v_w)$$ Labels: $c$ has $y = 1$; $n_1, n_2$ have $y = 0$. Ratio 1 : 2 (Quiz 4's “even ratio” was $k = 1$)."
     },
     {
      "q": "Rewrite it as a loss to minimize over $N$ samples $x_i = v_i^\\top v_w$ with labels $y_i$, using $\\sigma(-x) = 1-\\sigma(x)$. What is this loss called?",
      "pts": 4,
      "a": "$$\\mathcal L = -\\frac1N\\sum_{i=1}^N\\Big[y_i\\log\\sigma(x_i) + (1-y_i)\\log\\big(1-\\sigma(x_i)\\big)\\Big]$$ <b>Binary cross-entropy</b> (log loss): negative sampling is logistic regression on (word, context) pairs. Maximize $J$ ⇔ minimize $-J$; same optimum."
     },
     {
      "q": "At initialization $v_w = [1, 1]$, $v_c = [1, -1]$, $v_{n_1} = [-1, 1]$, $v_{n_2} = [1, -1]$, so every dot product is 0. Compute $J$, $\\frac{\\partial J}{\\partial v_w} = (1-\\sigma(x_c))v_c - \\sum_k\\sigma(x_{n_k})v_{n_k}$, and one gradient-ascent step with $\\eta = 0.1$.",
      "pts": 4,
      "a": "All $\\sigma(0) = 0.5$, so $J = 3\\log0.5 = -3\\ln2\\approx\\mathbf{-2.08}$. $$\\frac{\\partial J}{\\partial v_w} = 0.5[1,-1] - 0.5[-1,1] - 0.5[1,-1] = \\mathbf{[0.5, -0.5]}$$ Ascent (we maximize): $v_w\\leftarrow[1,1] + 0.1[0.5,-0.5] = \\mathbf{[1.05, 0.95]}$. Trap: with a loss to minimize you subtract the gradient of $-J$, which gives the same step."
     },
     {
      "q": "What is $k$, where are the negatives drawn from, and what does one update cost with negative sampling versus a full softmax over the vocabulary?",
      "pts": 4,
      "a": "$k$ is the number of negative (noise) words per positive pair, drawn from the unigram distribution raised to $\\frac34$, so rare words are picked a bit more often. Typical: 5–20 for small corpora, 2–5 for large ones. One update touches $k+1$ output vectors: $O((k+1)d)$, versus $O(Vd)$ for the full softmax."
     }
    ]
   },
   {
    "sec": "s8",
    "title": "Quiz 5 with numbers and a tanh",
    "q": "Quiz 5 asked for the bound and the three regimes. Here you plug in numbers, add the nonlinearity, and name the fixes.",
    "pts": 12,
    "parts": [
     {
      "q": "Linear RNN $h_t = Wh_{t-1}$, $\\|W\\| = \\lambda$. Bound $\\left\\|\\frac{\\partial h_K}{\\partial h_0}\\right\\|$ for $\\lambda = 0.5$ and $\\lambda = 2$ with $K = 10$. What can you say when $\\lambda = 1$?",
      "pts": 4,
      "a": "$$\\left\\|\\frac{\\partial h_K}{\\partial h_0}\\right\\| = \\|W^K\\|\\le\\lambda^K$$ $\\lambda = 0.5$: $\\le 2^{-10} = \\frac{1}{1024}\\approx0.001$ (vanishing). $\\lambda = 2$: the bound is $1024$; it is an upper bound only, but with $\\lambda > 1$ the norm can grow like this (exploding). $\\lambda = 1$: bounded by 1, no blow-up from the bound."
     },
     {
      "q": "Now $h_t = \\tanh(Wh_{t-1} + Ux_t)$. Write $\\frac{\\partial h_t}{\\partial h_{t-1}}$ and bound $\\left\\|\\frac{\\partial h_K}{\\partial h_0}\\right\\|$. If every $1 - h_t^2\\le\\gamma = 0.5$ and $\\lambda = 1.5$, does the gradient vanish or explode?",
      "pts": 4,
      "a": "$$\\frac{\\partial h_t}{\\partial h_{t-1}} = \\text{diag}(1 - h_t^2)\\,W$$ $$\\left\\|\\frac{\\partial h_K}{\\partial h_0}\\right\\|\\le\\prod_t\\|\\text{diag}(1-h_t^2)\\|\\,\\|W\\|\\le(\\gamma\\lambda)^K$$ $\\gamma\\lambda = 0.75 < 1$ → it <b>vanishes</b>, even though $\\lambda > 1$: saturated tanh units shrink the gradient."
     },
     {
      "q": "Fixes. (1) Clip $g = (6, 8)$ to norm $\\tau = 5$. (2) In an LSTM, $\\frac{\\partial c_t}{\\partial c_{t-1}} = f_t$. With $f_t = 0.95$ for 20 steps, compare $0.95^{20}\\approx0.36$ with a vanilla RNN at $\\lambda = 0.5$ over 20 steps.",
      "pts": 4,
      "a": "(1) $\\|g\\| = 10 > 5$, so $g\\leftarrow 5\\cdot\\frac{(6,8)}{10} = \\mathbf{(3, 4)}$: same direction, norm 5. (2) LSTM path keeps $\\approx0.36$; the RNN bound is $0.5^{20}\\approx10^{-6}$. The cell state is updated additively and scaled by a gate the model learns, not multiplied by $W$ every step. Clipping fixes exploding, not vanishing."
     }
    ]
   },
   {
    "sec": "s9",
    "title": "Quiz 6 with a causal mask",
    "q": "Quiz 6 had two tokens and no mask. Now three tokens with a causal mask. $X = \\begin{bmatrix}1&1&0&0\\\\0&0&1&1\\\\1&1&1&1\\end{bmatrix}$ (rows are $x_1, x_2, x_3$), $W_Q = W_K = I_4$, $W_V = \\begin{bmatrix}1&0\\\\0&0\\\\0&1\\\\0&0\\end{bmatrix}$, $d_k = 4$, weights applied as $XW$, softmax row-wise.",
    "pts": 20,
    "parts": [
     {
      "q": "Compute $Q$, $K$, $V$ and the scaled scores $S = \\frac{QK^\\top}{\\sqrt{d_k}}$.",
      "pts": 4,
      "a": "$Q = K = X$. $$V = XW_V = \\begin{bmatrix}1&0\\\\0&1\\\\1&1\\end{bmatrix}$$ $QK^\\top$ entries are dot products of the rows: $x_1\\cdot x_1 = 2$, $x_1\\cdot x_2 = 0$, $x_1\\cdot x_3 = 2$, $x_2\\cdot x_2 = 2$, $x_2\\cdot x_3 = 2$, $x_3\\cdot x_3 = 4$. Divide by $\\sqrt4 = 2$: $$S = \\begin{bmatrix}1&0&1\\\\0&1&1\\\\1&1&2\\end{bmatrix}$$"
     },
     {
      "q": "Write the causal mask $M$ and $S + M$. How many entries are masked for $n$ tokens?",
      "pts": 4,
      "a": "$$M = \\begin{bmatrix}0&-\\infty&-\\infty\\\\0&0&-\\infty\\\\0&0&0\\end{bmatrix} \\quad S+M = \\begin{bmatrix}1&-\\infty&-\\infty\\\\0&1&-\\infty\\\\1&1&2\\end{bmatrix}$$ Token $t$ may look at positions $j\\le t$. Masked entries: $\\frac{n(n-1)}{2}$, here 3. The mask is added <b>before</b> softmax, so $e^{-\\infty} = 0$."
     },
     {
      "q": "Softmax each row of $S + M$. Leave answers in terms of $e$.",
      "pts": 6,
      "a": "Row 1: only one finite entry → $[1, 0, 0]$. Row 2: $[e^0, e^1]$ → $\\left[\\frac{1}{1+e}, \\frac{e}{1+e}, 0\\right]$. Row 3: $[e, e, e^2]$, divide by $e$ → $[1, 1, e]$: $$A = \\begin{bmatrix}1&0&0\\\\\\frac{1}{1+e}&\\frac{e}{1+e}&0\\\\\\frac{1}{2+e}&\\frac{1}{2+e}&\\frac{e}{2+e}\\end{bmatrix}$$ With $e\\approx2.72$: row 2 $\\approx[0.27, 0.73, 0]$, row 3 $\\approx[0.21, 0.21, 0.58]$. Each row sums to 1."
     },
     {
      "q": "Compute the output $AV$.",
      "pts": 4,
      "a": "$$AV = \\begin{bmatrix}1&0\\\\\\frac{1}{1+e}&\\frac{e}{1+e}\\\\\\frac{1+e}{2+e}&\\frac{1+e}{2+e}\\end{bmatrix}\\approx\\begin{bmatrix}1&0\\\\0.27&0.73\\\\0.79&0.79\\end{bmatrix}$$ Row 1 copies $v_1$: the first token can only attend to itself."
     },
     {
      "q": "Without the mask, what would row 1 of $A$ be, and why does a decoder need the mask?",
      "pts": 2,
      "a": "Row 1 of $S$ is $[1, 0, 1]$ → $\\left[\\frac{e}{2e+1}, \\frac{1}{2e+1}, \\frac{e}{2e+1}\\right]\\approx[0.42, 0.16, 0.42]$. Token 1 would read tokens 2 and 3, the very words it is trained to predict: training would leak the answer and the model could not generate left to right."
     }
    ]
   }
  ],
  "total": 115
 },
 {
  "id": "p1",
  "practice": "P1",
  "title": "Labs and homework, expanded",
  "minutes": 150,
  "note": "Homework and labs without code: shapes, parameter counts, masks, edge cases (start and end tokens, unknown words, padding) and complexity.",
  "problems": [
   {
    "sec": "s9",
    "title": "Self-attention lab: every shape, mask and cost",
    "q": "No code: write the shapes. Batch $B = 2$, sequence length $n = 5$, $d_{\\text{model}} = 12$, $h = 3$ heads ($d_{\\text{head}} = 4$), input $X\\in\\mathbb R^{2\\times5\\times12}$, weights applied as $XW$.",
    "pts": 24,
    "parts": [
     {
      "q": "Give the shape of: $W_Q$; $Q$; $Q$ after splitting into heads; the scores $QK^\\top$; the softmax weights; the per-head output; the concatenated output; the final output after $W_O$.",
      "pts": 6,
      "a": "$W_Q$: $(12, 12)$. $Q = XW_Q$: $(2, 5, 12)$. Split: $(2, 3, 5, 4)$ = (batch, heads, tokens, $d_{\\text{head}}$). Scores: $(2, 3, 5, 5)$. Softmax: $(2, 3, 5, 5)$, each row sums to 1. Per-head output (weights × $V$): $(2, 3, 5, 4)$. Concat: $(2, 5, 12)$. After $W_O$ $(12, 12)$: $(2, 5, 12)$, same as the input, which is what lets layers stack."
     },
     {
      "q": "Write masked scaled dot-product attention in one line. Item 2 of the batch has only 3 real tokens (2 padding). Which score entries get $-\\infty$ for a padding mask, and what shape is that mask? How many entries does a causal mask hide in a $5\\times5$ score matrix?",
      "pts": 4,
      "a": "$$\\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}} + M\\right)V$$ Padding mask: for item 2, columns 4 and 5 (keys that are padding) get $-\\infty$ in every row and head; shape $(B, 1, 1, n) = (2, 1, 1, 5)$, broadcast over heads and query rows. Causal: entries with $j > t$: $\\frac{5\\cdot4}{2} = \\mathbf{10}$. A decoder adds both masks. In code $-\\infty$ is often a large negative number such as $-10^9$."
     },
     {
      "q": "Parameters of this attention layer without biases, and with biases. Does the count change with the number of heads? With the sequence length?",
      "pts": 4,
      "a": "Four $d\\times d$ matrices ($W_Q, W_K, W_V, W_O$): $4\\cdot12^2 = \\mathbf{576}$. With biases: $4(144 + 12) = \\mathbf{624}$. Neither heads nor $n$ change it: heads only split the same $d$ columns, and the weights are shared across positions."
     },
     {
      "q": "Time and memory. Give the cost of the projections and of the score matrix in big-O. If $n$ doubles from 1024 to 2048 with $d = 768$ fixed, by what factor does each grow? Which term dominates when $n > d$?",
      "pts": 6,
      "a": "Projections: $O(nd^2)$. Scores and weighted sum: $O(n^2d)$. Memory for the weights: $O(Bhn^2)$. Doubling $n$: projections ×2, scores ×4. When $n > d$, the $n^2d$ term dominates, which is why long context is expensive."
     },
     {
      "q": "Cross-attention in an encoder-decoder: decoder length $m = 7$, encoder length $n = 5$. Where do $Q$, $K$, $V$ come from, what is the score shape per head, and is a causal mask used?",
      "pts": 4,
      "a": "$Q$ from the decoder states, $K$ and $V$ from the encoder output. Scores per head: $(m, n) = (7, 5)$. No causal mask in cross-attention (the whole source is known); only a padding mask on the encoder positions. The decoder's own self-attention uses a $7\\times7$ causal mask."
     }
    ]
   },
   {
    "sec": "s8",
    "title": "HW6 NER with an LSTM: shapes, parameters, masking",
    "q": "Model from HW6: Embedding(mask_zero=True) → LSTM(return_sequences=True) → Dense(17, log-softmax). Batch 64, padded length 104, vocabulary 20,000 ids (id 0 is padding), embedding size 100, LSTM size $h = 128$, 17 tags.",
    "pts": 20,
    "parts": [
     {
      "q": "Give the output shape of each layer. What changes if the LSTM uses return_sequences=False, and why is that wrong for NER?",
      "pts": 6,
      "a": "$(64, 104)$ → Embedding $(64, 104, 100)$ → LSTM $(64, 104, 128)$ → Dense $(64, 104, 17)$. With return_sequences=False the LSTM returns only the last state, $(64, 128)$: one vector per sentence. NER needs one tag per token."
     },
     {
      "q": "Count the parameters of each layer. Then: a bidirectional LSTM, and a GRU (classic form) of the same size.",
      "pts": 6,
      "a": "Embedding: $20{,}000\\times100 = \\mathbf{2{,}000{,}000}$. LSTM: $4(h^2 + hx + h) = 4(16384 + 12800 + 128) = \\mathbf{117{,}248}$. Dense: $128\\cdot17 + 17 = \\mathbf{2{,}193}$. Bidirectional: $2\\times117{,}248 = 234{,}496$, output 256 wide, so Dense becomes $256\\cdot17 + 17 = 4{,}369$. GRU: $3(16384 + 12800 + 128) = 87{,}936$ (Keras default reset_after=True adds $3h$: 88,320)."
     },
     {
      "q": "A sentence of 6 real tokens is padded to 8; padding labels are $-1$. The model gets 5 of the 6 real tags right. Masked accuracy? If the padding had instead been labeled with the tag O and the model predicted O there, what would unmasked accuracy report?",
      "pts": 4,
      "a": "Masked: $\\frac56\\approx\\mathbf{83\\%}$. Unmasked with O padding: $\\frac{5+2}{8} = \\mathbf{87.5\\%}$, inflated by free points on padding. The loss is masked the same way: average only over the 6 real tokens."
     },
     {
      "q": "The last layer is a log-softmax and the loss is the negative log-likelihood of the gold tag. Three real tokens have gold log-probabilities $-0.1, -0.2, -0.3$. Compute the loss. Why log-softmax rather than softmax then log?",
      "pts": 4,
      "a": "$\\mathcal L = -\\frac13(-0.1 - 0.2 - 0.3) = \\mathbf{0.2}$. Log-softmax + NLL is cross-entropy. Computing log-softmax directly is numerically stable (no $\\log$ of a tiny number rounded to 0)."
     }
    ]
   },
   {
    "sec": "s5",
    "title": "HW4 n-gram edge cases: start, end, unknown words",
    "q": "Training corpus, three sentences: “$\\langle s\\rangle$ I am Sam $\\langle/s\\rangle$”, “$\\langle s\\rangle$ Sam I am $\\langle/s\\rangle$”, “$\\langle s\\rangle$ I do not like green eggs and ham $\\langle/s\\rangle$”.",
    "pts": 20,
    "parts": [
     {
      "q": "MLE bigrams: $P(\\text{I}\\mid\\langle s\\rangle)$, $P(\\text{am}\\mid\\text{I})$, $P(\\text{Sam}\\mid\\text{am})$, $P(\\langle/s\\rangle\\mid\\text{Sam})$, and $P(\\langle s\\rangle\\text{ I am Sam }\\langle/s\\rangle)$.",
      "pts": 6,
      "a": "$\\frac23$ (2 of 3 sentences start with I), $\\frac23$ (I occurs 3 times, followed by am twice), $\\frac12$ (am occurs twice), $\\frac12$ (Sam occurs twice, once at the end). Sentence: $\\frac23\\cdot\\frac23\\cdot\\frac12\\cdot\\frac12 = \\mathbf{\\frac19}$."
     },
     {
      "q": "Add-one smoothing with HW4's convention: $V$ = word types + $\\langle/s\\rangle$ + $\\langle\\text{unk}\\rangle$ ($\\langle s\\rangle$ is never predicted, so it is not counted). Find $V$, then smoothed $P(\\text{Sam}\\mid\\text{am})$ and $P(\\text{ham}\\mid\\text{am})$.",
      "pts": 6,
      "a": "Word types: I, am, Sam, do, not, like, green, eggs, and, ham = 10, so $V = 10 + 2 = \\mathbf{12}$. $$P(\\text{Sam}\\mid\\text{am}) = \\frac{1+1}{2+12} = \\frac17\\qquad P(\\text{ham}\\mid\\text{am}) = \\frac{0+1}{2+12} = \\frac{1}{14}$$"
     },
     {
      "q": "Test sentence “$\\langle s\\rangle$ I am Bob $\\langle/s\\rangle$”. Bob is not in training. What happens under MLE and under add-one?",
      "pts": 4,
      "a": "Bob is mapped to $\\langle\\text{unk}\\rangle$. MLE: $C(\\text{am},\\langle\\text{unk}\\rangle) = 0$, so the sentence probability is 0 and perplexity is infinite. Add-one: $\\frac{0+1}{2+12} = \\frac{1}{14}$, so the sentence gets a small nonzero probability. Without the $\\langle\\text{unk}\\rangle$ mapping the word would have no row or column at all."
     },
     {
      "q": "Perplexity of “$\\langle s\\rangle$ I am Sam $\\langle/s\\rangle$” under MLE. How many tokens do you count?",
      "pts": 4,
      "a": "Count the predicted tokens: I, am, Sam, $\\langle/s\\rangle$, so $n = 4$ ($\\langle s\\rangle$ is given, not predicted). $$\\text{PP} = \\left(\\tfrac19\\right)^{-1/4} = 9^{1/4} = \\sqrt3\\approx\\mathbf{1.73}$$"
     }
    ]
   },
   {
    "sec": "s6",
    "title": "HW5 embeddings: co-occurrence, PMI, SVD, analogies",
    "q": "",
    "pts": 18,
    "parts": [
     {
      "q": "Corpus: “I like NLP . I like deep learning . I enjoy flying .” Window 1, symmetric. Give the co-occurrence counts $C(\\text{I}, \\text{like})$, $C(\\text{like}, \\text{NLP})$, $C(\\text{like}, \\text{deep})$, $C(\\text{I}, \\text{enjoy})$ and the full row for “like”.",
      "pts": 4,
      "a": "$C(\\text{I},\\text{like}) = 2$, $C(\\text{like},\\text{NLP}) = 1$, $C(\\text{like},\\text{deep}) = 1$, $C(\\text{I},\\text{enjoy}) = 1$. Row “like”: I 2, NLP 1, deep 1, all others 0. The matrix is symmetric."
     },
     {
      "q": "PMI with $P(x,y) = 0.1$, $P(x) = 0.2$, $P(y) = 0.25$ (log base 2). Then $P(x,y) = 0.01$ with the same marginals. What does PPMI store for each?",
      "pts": 4,
      "a": "$$\\text{PMI} = \\log_2\\frac{0.1}{0.2\\cdot0.25} = \\log_2 2 = \\mathbf 1$$ Second: $\\log_2\\frac{0.01}{0.05} = \\log_2 0.2\\approx-2.32$. PPMI $= \\max(0, \\text{PMI})$: stores 1 and 0. Negative PMI estimates are unreliable on small counts."
     },
     {
      "q": "SVD on a $10{,}000\\times10{,}000$ co-occurrence matrix $A = USV^\\top$, keeping $d = 300$. Shapes of $U_d$, $S_d$ and the embedding matrix. HW5 skipped the first 3 components: which ones do you keep, and what is the usual reason?",
      "pts": 4,
      "a": "$U_d$: $10{,}000\\times300$; $S_d$: $300\\times300$; embeddings $U_dS_d$ (or $U_d$): $10{,}000\\times300$, one row per word. Skipping the first 3: keep components 4 to 303. The top components tend to capture overall word frequency rather than meaning."
     },
     {
      "q": "Analogy king − man + woman with king $= [3, 1]$, man $= [2, 0]$, woman $= [2, 2]$. Candidates: queen $= [2, 3]$, prince $= [4, 1]$. Pick by cosine; no calculator needed.",
      "pts": 6,
      "a": "Target $t = [3, 1] - [2, 0] + [2, 2] = [3, 3]$. $$\\cos(t,\\text{queen}) = \\frac{6+9}{\\sqrt{18}\\sqrt{13}} = \\frac{15}{\\sqrt{234}}\\qquad \\cos(t,\\text{prince}) = \\frac{12+3}{\\sqrt{18}\\sqrt{17}} = \\frac{15}{\\sqrt{306}}$$ Same numerator, smaller denominator → <b>queen</b> ($\\approx0.98$ vs $0.86$). Exclude the three input words from the candidates."
     }
    ]
   },
   {
    "sec": "s2",
    "title": "Naive Bayes, then one logistic regression step (Lab 3)",
    "q": "Training: positive “good great fun”, “great acting”; negative “boring bad”, “bad plot boring fun”.",
    "pts": 18,
    "parts": [
     {
      "q": "Laplace-smoothed $P(w\\mid c) = \\frac{\\text{freq}(w,c)+1}{N_c+V}$ for great, plot and fun in both classes.",
      "pts": 6,
      "a": "$N_{\\text{pos}} = 5$, $N_{\\text{neg}} = 6$, $V = 7$ (good, great, fun, acting, boring, bad, plot). Pos: great $\\frac{3}{12}$, plot $\\frac{1}{12}$, fun $\\frac{2}{12}$. Neg: great $\\frac{1}{13}$, plot $\\frac{2}{13}$, fun $\\frac{2}{13}$."
     },
     {
      "q": "Classify “great plot fun” with the log-ratio score (priors are equal).",
      "pts": 4,
      "a": "Log prior $= \\log\\frac{2}{2} = 0$. Ratios: great $\\frac{3/12}{1/13} = \\frac{13}{4}$, plot $\\frac{1/12}{2/13} = \\frac{13}{24}$, fun $\\frac{2/12}{2/13} = \\frac{13}{12}$. Product $= \\frac{2197}{1152}\\approx1.91$, so the score $= \\ln1.91\\approx\\mathbf{0.65 > 0}$ → <b>positive</b>. “great” outweighs “plot”."
     },
     {
      "q": "The test review contains “amazing”, which never appears in training. What does the lab do with it, and why not smooth it in?",
      "pts": 4,
      "a": "Skip it: it is not in the vocabulary, so it adds nothing to either class. If you smoothed it, both classes would give $\\frac{1}{N_c+V}$, a ratio near 1 that only reflects the class sizes, not sentiment."
     },
     {
      "q": "Logistic regression on one example: features $x = [1, 2]$ (bias, count), $\\theta = [0, 0]$, $y = 1$, $\\eta = 0.5$. Compute $h$, the gradient $(h - y)x$ and the new $\\theta$.",
      "pts": 4,
      "a": "$h = \\sigma(0) = 0.5$. Gradient $= (0.5 - 1)[1, 2] = [-0.5, -1]$. $\\theta\\leftarrow\\theta - \\eta\\cdot\\text{grad} = [0, 0] - 0.5[-0.5, -1] = \\mathbf{[0.25, 0.5]}$. The score for this example rises, as it should for $y = 1$."
     }
    ]
   },
   {
    "sec": "s3",
    "title": "Text processing: TF-IDF, stemming, tries (HW1, HW3)",
    "q": "",
    "pts": 10,
    "parts": [
     {
      "q": "4 documents. “neural” appears 3 times in a 100-word document and in only 1 document overall; “the” appears in all 4. Compute tf-idf for both (log base 10, $\\log_{10}4\\approx0.6$).",
      "pts": 4,
      "a": "neural: $\\frac{3}{100}\\cdot\\log_{10}\\frac41 = 0.03\\cdot0.6 = \\mathbf{0.018}$. the: $\\text{idf} = \\log_{10}\\frac44 = 0$, so tf-idf $= \\mathbf 0$ whatever its count. A word in every document cannot tell documents apart."
     },
     {
      "q": "Stem and lemmatize “studies”, “better” and “running”. What is the difference?",
      "pts": 3,
      "a": "Stemmer (Porter): studi, better, run. Lemmatizer: study, good (as an adjective), run. A stemmer chops suffixes by rule and can produce non-words; a lemmatizer looks up the dictionary form and needs the part of speech."
     },
     {
      "q": "Autocomplete over $|V| = 50{,}000$ words with prefix “inter”: cost of a list scan versus a trie lookup.",
      "pts": 3,
      "a": "List scan: compare the prefix with every word, $O(|V|\\cdot|\\text{prefix}|)$. Trie: walk 5 edges, $O(|\\text{prefix}|)$, then list the subtree. Autocomplete uses a trie for this reason."
     }
    ]
   },
   {
    "sec": "s11",
    "title": "Retrieval and agents on paper (Labs 10–11)",
    "q": "",
    "pts": 12,
    "parts": [
     {
      "q": "Query $q = [1, 1, 0]$. Chunks $c_1 = [1, 0, 0]$, $c_2 = [1, 1, 1]$, $c_3 = [0, 1, 1]$. Rank by cosine and give the top 2.",
      "pts": 4,
      "a": "$\\cos(q,c_1) = \\frac{1}{\\sqrt2}\\approx0.71$, $\\cos(q,c_2) = \\frac{2}{\\sqrt2\\sqrt3}\\approx0.82$, $\\cos(q,c_3) = \\frac{1}{2} = 0.5$. Top 2: $c_2$, $c_1$."
     },
     {
      "q": "Hybrid retrieval: keyword scores (normalized) $c_1$ 0.2, $c_2$ 0.1, $c_3$ 1.0. Score $= 0.5\\cdot\\text{keyword} + 0.5\\cdot\\text{cosine}$. New top 2?",
      "pts": 4,
      "a": "$c_1$: $0.1 + 0.354 = 0.454$. $c_2$: $0.05 + 0.408 = 0.458$. $c_3$: $0.5 + 0.25 = \\mathbf{0.75}$. Top 2: $c_3$, $c_2$. An exact keyword match (a name, an error code) can win even when its embedding is not the closest."
     },
     {
      "q": "Put this ReAct trace in order and say which lines the model writes and which come from the environment: Observation, Action[Finish], Thought, Action[Search], Thought.",
      "pts": 4,
      "a": "Thought → Action[Search[…]] → Observation → Thought → Action[Finish[answer]]. The model writes the Thoughts and Actions; the Observation is the tool's output, pasted back into the prompt. The model must not write its own Observation."
     }
    ]
   }
  ],
  "total": 122
 },
 {
  "id": "p2",
  "practice": "P2",
  "title": "Connect the lectures",
  "minutes": 80,
  "note": "Short answers that compare ideas across weeks: MSE versus BCE, what k does in skip-gram, LoRA versus fine-tuning, and eleven more.",
  "problems": [
   {
    "sec": "s1",
    "title": "MSE versus BCE",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "For a sigmoid classifier, compare MSE and BCE: the gradient $\\delta$, behavior when the model is confidently wrong, convexity in $w$, and the probability model behind each. When is MSE the right choice?",
      "pts": 5,
      "a": "BCE: $\\delta = \\hat y - y$. MSE: $\\delta = (\\hat y - y)\\hat y(1-\\hat y)$, near 0 when the sigmoid saturates, so a confidently wrong model learns slowly. With a sigmoid, BCE is convex in $w$; MSE is not. BCE is the MLE of a Bernoulli label; MSE is the MLE under Gaussian noise. Use MSE for real-valued targets (regression), BCE for 0/1 labels."
     }
    ]
   },
   {
    "sec": "s6",
    "title": "What $k$ and the window do in skip-gram",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "In skip-gram with negative sampling, what are $k$ and the window size $m$? For a 10-word sentence with $m = 2$ and $k = 5$, how many positive and negative training pairs are there? What happens if $k$ is too large?",
      "pts": 5,
      "a": "$m$ sets which neighbors count as context (positives); $k$ is how many noise words are sampled per positive. Positive pairs: ordered pairs at distance 1 or 2: $2(9 + 8) = \\mathbf{34}$. Negatives: $34\\times5 = \\mathbf{170}$. Larger $k$ gives a better estimate per step but costs $O(k)$ more work, with little gain on big corpora: 5–20 suits small corpora, 2–5 large ones."
     }
    ]
   },
   {
    "sec": "s10",
    "title": "LoRA, full fine-tuning, RAG or prompting?",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "For a $4096\\times4096$ weight with LoRA rank $r = 8$, how many trainable parameters versus full fine-tuning? Then say when you would pick each of LoRA, full fine-tuning, RAG and in-context learning.",
      "pts": 5,
      "a": "LoRA: $r(d_i + d_o) = 8\\cdot8192 = \\mathbf{65{,}536}$ versus $4096^2 = \\mathbf{16{,}777{,}216}$, about 0.4%. LoRA: limited GPU memory, small task data, many tasks sharing one base (swap adapters). Full fine-tuning: lots of data, a big shift in domain or behavior, compute available. RAG: knowledge that changes or must be cited; no training. ICL: a few examples, fast to try, limited by the context window."
     }
    ]
   },
   {
    "sec": "s2",
    "title": "Naive Bayes versus logistic regression",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "Compare them: what each models, the assumption, how they behave with little data and with correlated features, and what they share.",
      "pts": 5,
      "a": "Naive Bayes is generative: it models $P(x\\mid c)P(c)$ and assumes features are independent given the class. Logistic regression is discriminative: it models $P(c\\mid x)$ directly. With little data NB often does better (fewer parameters to estimate). With correlated features (e.g. “New” and “York”) NB double-counts evidence; LR learns weights that share it. Both produce a linear decision rule on log-odds."
     }
    ]
   },
   {
    "sec": "s9",
    "title": "n-gram, RNN and transformer language models",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "Compare the three on: how much context each uses, how unseen sequences are handled, whether training is parallel over positions, and the cost per generated token.",
      "pts": 5,
      "a": "n-gram: fixed $n-1$ words; unseen n-grams need smoothing or backoff; counting is trivial; $O(1)$ lookup per token. RNN: in principle unbounded context, in practice limited by vanishing gradients; generalizes through embeddings; training is sequential over time; $O(d^2)$ per token. Transformer: the full window; parallel training over positions; $O(nd)$ per token with a KV cache (attention over all previous tokens), $O(n^2d)$ to process a sequence."
     }
    ]
   },
   {
    "sec": "s7",
    "title": "Edit distance and Viterbi are the same idea",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "What do the minimum edit distance DP and the Viterbi algorithm have in common, and how do they differ? Where do greedy decoding and beam search fit?",
      "pts": 5,
      "a": "Both fill a table cell by cell from earlier cells, keep backpointers and trace back the best path. Edit distance minimizes a sum of costs, $O(mn)$. Viterbi maximizes a product of probabilities (a sum of logs), $O(K^2n)$. Greedy picks the best option at each step with no table (beam width 1); beam search keeps the $\\beta$ best partial paths, $O(\\beta Kn)$, and can miss the optimum that Viterbi finds."
     }
    ]
   },
   {
    "sec": "s8",
    "title": "Why attention beats recurrence on long range",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "Explain, using path length, why attention handles long-range dependencies better than an RNN. How do the LSTM cell state and the transformer's residual connections play a similar role? What is the price of attention?",
      "pts": 5,
      "a": "In an RNN, information from position 1 reaches position $n$ through $n$ multiplications by the Jacobian, so it vanishes or explodes. In attention every position reads every other in one step: path length $O(1)$. The LSTM cell ($c_t = f_t\\odot c_{t-1} + \\ldots$) and residuals ($x + F(x)$) both give an additive path, so gradients do not shrink at every layer or step. Price: $O(n^2)$ time and memory in the sequence length."
     }
    ]
   },
   {
    "sec": "s3",
    "title": "Unknown words across the course",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "How does each handle a word never seen in training: an n-gram model, a word-level word2vec model, BPE/WordPiece, FastText?",
      "pts": 5,
      "a": "n-gram: map it to $\\langle\\text{unk}\\rangle$ and rely on smoothing. word2vec: no vector at all (only an $\\langle\\text{unk}\\rangle$ fallback). BPE/WordPiece: split it into known subwords, so there is no true OOV. FastText: sum its character n-gram vectors, giving a reasonable vector for rare or misspelled words."
     }
    ]
   },
   {
    "sec": "s10",
    "title": "Temperature, top-k, top-p and beam search",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "Logits $[2, 1, 0]$. Describe the distribution at $T = 1$, $T = 2$ and $T\\to0$. When would you use greedy or beam search, and when sampling with top-p?",
      "pts": 5,
      "a": "$T = 1$: $\\approx[0.67, 0.24, 0.09]$. $T = 2$ (logits halved): $\\approx[0.51, 0.31, 0.19]$, flatter. $T\\to0$: $[1, 0, 0]$, greedy. Beam or greedy for tasks with one right answer (translation, extraction). Sampling with $T\\approx0.7$–$1$ and top-p 0.9 for open-ended text, where beam search turns repetitive. Top-k keeps a fixed number of tokens; top-p keeps the smallest set whose probability reaches $p$."
     }
    ]
   },
   {
    "sec": "s11",
    "title": "PPO, DPO and GRPO",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "For each method: does it need a reward model, a value model (critic), and what data does it train on? What keeps the policy close to the starting model?",
      "pts": 5,
      "a": "PPO-RLHF: reward model yes, critic yes, on-policy samples scored by the reward model. DPO: no reward model, no critic, offline preference pairs $(x, y_w, y_l)$. GRPO: a reward (model or rule, e.g. a correct math answer), no critic: the advantage is the reward relative to its group of $G$ samples, $\\frac{r_i - \\text{mean}}{\\text{std}}$. All three stay near the reference model: PPO and GRPO with a KL penalty, DPO through the $\\beta\\log\\frac{\\pi_\\theta}{\\pi_{\\text{ref}}}$ terms."
     }
    ]
   },
   {
    "sec": "s9",
    "title": "BERT, GPT and T5",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "For each: architecture, attention mask, pretraining objective, and a task it fits best.",
      "pts": 5,
      "a": "BERT: encoder only, bidirectional (no causal mask), masked language modeling; classification, NER, extractive QA. GPT: decoder only, causal mask, next-token prediction; generation and chat. T5: encoder-decoder, bidirectional encoder plus causal decoder with cross-attention, span corruption, every task as text-to-text; translation and summarization."
     }
    ]
   },
   {
    "sec": "s10",
    "title": "Chinchilla on paper",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "With $C\\approx6ND$ and the Chinchilla rule $D\\approx20N$, find $N$ and $D$ for $C = 1.2\\times10^{22}$ FLOPs. What does inference cost per token? Why do labs often train smaller models on far more tokens than $20N$?",
      "pts": 5,
      "a": "$C = 6N\\cdot20N = 120N^2$, so $N^2 = 10^{20}$: $N = \\mathbf{10^{10}}$ (10B parameters), $D = \\mathbf{2\\times10^{11}}$ (200B tokens). Inference $\\approx2N = 2\\times10^{10}$ FLOPs per token. Over-training: a smaller model is cheaper every time it is served, so spending extra training compute pays off when inference volume is large."
     }
    ]
   },
   {
    "sec": "s5",
    "title": "Perplexity, cross-entropy and softmax",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "How are perplexity and cross-entropy related? A language model has average cross-entropy 2.3 nats per token: what is its perplexity? What perplexity does a uniform model over $V$ words get?",
      "pts": 5,
      "a": "$\\text{PP} = e^{H}$ with $H$ the average cross-entropy in nats (or $2^H$ in bits). $e^{2.3}\\approx\\mathbf{10}$: as unsure as a 10-way choice. Uniform: every token has probability $\\frac1V$, so $\\text{PP} = \\mathbf V$. Training a softmax LM with cross-entropy is minimizing log perplexity."
     }
    ]
   },
   {
    "sec": "s2",
    "title": "Laplace smoothing shows up twice",
    "q": "",
    "pts": 5,
    "parts": [
     {
      "q": "Write add-one smoothing for Naive Bayes and for a bigram model side by side. What plays the role of the total, and what is $V$ in each?",
      "pts": 5,
      "a": "$$P(w\\mid c) = \\frac{\\text{freq}(w,c)+1}{N_c + V}\\qquad P(w\\mid w_{-1}) = \\frac{C(w_{-1}w)+1}{C(w_{-1}) + V}$$ Total: all word tokens in class $c$, versus all occurrences of the previous word. $V$ is the vocabulary size in both: one pseudo-count for every word that could follow. Same goal: no zero probability for an unseen pair."
     }
    ]
   }
  ],
  "total": 70
 }
];

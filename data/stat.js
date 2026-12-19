window.BANK = window.BANK || [];
window.BANK.push(...[

  // 2.1
  ["2.1", "concept", 1, 0,
    String.raw`On $\Omega=\{1,2,3\}$, which family of events is a $\sigma$-algebra?`,
    String.raw`在样本空间 $\Omega=\{1,2,3\}$ 上，以下哪个事件族是 $\sigma$ 代数？`,
    [
      [String.raw`$\{\varnothing,\{1\},\Omega\}$`, String.raw`$\{\varnothing,\{1\},\Omega\}$`],
      [String.raw`$\{\varnothing,\{1\},\{2,3\},\Omega\}$`, String.raw`$\{\varnothing,\{1\},\{2,3\},\Omega\}$`],
      [String.raw`$\{\varnothing,\{1\},\{2\},\{3\},\Omega\}$`, String.raw`$\{\varnothing,\{1\},\{2\},\{3\},\Omega\}$`],
      [String.raw`$\{\{1\},\{2,3\}\}$`, String.raw`$\{\{1\},\{2,3\}\}$`]
    ], 1,
    String.raw`必须含 $\Omega$，且对取补与可列并封闭。将样本空间分成 $\{1\}$ 与 $\{2,3\}$ 两块，所有可能的并组成 $\{\varnothing,\{1\},\{2,3\},\Omega\}$。取补和可列并仍是这些块的并。其余选项缺少 $\{1\}$ 的补集或 $\Omega$。`,
    String.raw`A $\sigma$-algebra contains $\Omega$ and is closed under complements and countable unions. Take all unions of the blocks $\{1\}$ and $\{2,3\}$ to get $\{\varnothing,\{1\},\{2,3\},\Omega\}$. Complements and countable unions remain unions of these blocks. The other families lack either the complement of $\{1\}$ or $\Omega$.`
  ],
  ["2.1", "proof", 1, 1,
    String.raw`Using only the probability axioms, prove that $P(A^c)=1-P(A)$ for every event $A\in\mathcal F$.`,
    String.raw`只用概率公理证明，对任意事件 $A\in\mathcal F$ 都有 $P(A^c)=1-P(A)$。`,
    null, null,
    String.raw`对两两互斥的 $\Omega,\varnothing,\varnothing,\ldots$ 用可列可加性，得到 $1=1+\sum_{i=1}^\infty P(\varnothing)$。由非负性，$P(\varnothing)=0$。因此有限个互斥事件后补空集即可得到有限可加性。又因为 $A\cap A^c=\varnothing$ 且 $A\cup A^c=\Omega$，所以 $$1=P(\Omega)=P(A)+P(A^c).$$ 两边减去 $P(A)$ 即得结论。`,
    String.raw`Apply countable additivity to the disjoint sequence $\Omega,\varnothing,\varnothing,\ldots$. This gives $1=1+\sum_{i=1}^\infty P(\varnothing)$, so nonnegativity forces $P(\varnothing)=0$. Padding a finite disjoint family with empty sets now yields finite additivity. Since $A$ and $A^c$ partition $\Omega$, $$1=P(\Omega)=P(A)+P(A^c).$$ Subtract $P(A)$ to obtain the stated identity.`
  ],
  ["2.1", "calc", 1, 0,
    String.raw`Suppose $P(A)=0.6$, $P(B)=0.5$, and $P(A\cap B)=0.2$. What is the probability that exactly one of the events occurs?`,
    String.raw`已知 $P(A)=0.6$、$P(B)=0.5$、$P(A\cap B)=0.2$。两个事件中恰好一个发生的概率是多少？`,
    [
      [String.raw`$0.9$`, String.raw`$0.9$`],
      [String.raw`$0.3$`, String.raw`$0.3$`],
      [String.raw`$0.5$`, String.raw`$0.5$`],
      [String.raw`$0.7$`, String.raw`$0.7$`]
    ], 3,
    String.raw`“恰好一个”对应 $A\setminus B$ 与 $B\setminus A$ 的不交并。两部分的概率分别为 $0.6-0.2=0.4$ 和 $0.5-0.2=0.3$，相加为 $0.7$。若只减去一次交集，会把两个事件同时发生的情况也算进去。`,
    String.raw`The event is the disjoint union of $A\setminus B$ and $B\setminus A$. Their probabilities are $0.6-0.2=0.4$ and $0.5-0.2=0.3$, giving $0.7$. Subtracting the intersection only once would count the outcome where both occur.`
  ],
  ["2.1", "proof", 2, 3,
    String.raw`Let $A_n\subseteq A_{n+1}$ for every $n\ge1$ and define $\lim_n A_n=\bigcup_{i=1}^\infty A_i$. Use the probability axioms to prove $\lim_nP(A_n)=P(\lim_n A_n)$.`,
    String.raw`设事件列对每个 $n\ge1$ 满足 $A_n\subseteq A_{n+1}$，定义 $\lim_n A_n=\bigcup_{i=1}^\infty A_i$。从概率公理证明 $\lim_nP(A_n)=P(\lim_n A_n)$。`,
    null, null,
    String.raw`令 $A_0=\varnothing$，$B_i=A_i\setminus A_{i-1}$。若 $i<j$，则 $B_i\subseteq A_{j-1}$，而 $B_j$ 排除了 $A_{j-1}$，故这些新增部分两两互斥。按每个结果首次进入的时刻分组，有 $A_n=\bigcup_{i=1}^n B_i$，且 $\bigcup_i A_i=\bigcup_i B_i$。分别用有限和可列可加性，得到 $$\lim_nP(A_n)=\lim_n\sum_{i=1}^nP(B_i)=\sum_{i=1}^\infty P(B_i)=P\left(\bigcup_i A_i\right).$$ 中间一步是非负级数的定义。`,
    String.raw`Set $A_0=\varnothing$ and $B_i=A_i\setminus A_{i-1}$. For $i<j$, $B_i\subseteq A_{j-1}$ while $B_j$ excludes $A_{j-1}$, so the increments are disjoint. Grouping outcomes by the first event they enter gives $A_n=\bigcup_{i=1}^n B_i$ and $\bigcup_i A_i=\bigcup_i B_i$. Finite and countable additivity give $$\lim_nP(A_n)=\lim_n\sum_{i=1}^nP(B_i)=\sum_{i=1}^\infty P(B_i)=P\left(\bigcup_i A_i\right).$$ The middle equality is the definition of a nonnegative series.`
  ],
  ["2.1", "proof", 2, 0,
    String.raw`Assume continuity from below. For a decreasing sequence $A_1\supseteq A_2\supseteq\cdots$, prove $P(\bigcap_n A_n)=\lim_n P(A_n)$. Then evaluate this limit if $P(A_n)=1/(n+1)$.`,
    String.raw`已知概率对递增事件列连续。设 $A_1\supseteq A_2\supseteq\cdots$，证明 $P(\bigcap_n A_n)=\lim_n P(A_n)$。若 $P(A_n)=1/(n+1)$，再求该极限。`,
    null, null,
    String.raw`令 $B_n=A_n^c$，则 $B_n$ 递增。由德摩根律与递增连续性，$$P\left(\bigcap_nA_n\right)=1-P\left(\bigcup_n B_n\right)=1-\lim_n[1-P(A_n)]=\lim_nP(A_n).$$ 代入 $1/(n+1)$ 得极限为 $0$。交集概率为零不要求交集为空。`,
    String.raw`The complements $B_n=A_n^c$ are increasing. Apply De Morgan's law and continuity from below to get $$P\left(\bigcap_nA_n\right)=1-P\left(\bigcup_n B_n\right)=1-\lim_n[1-P(A_n)]=\lim_nP(A_n).$$ Substituting $1/(n+1)$ gives zero. A zero-probability intersection need not be empty.`
  ],

  // 2.2
  ["2.2", "concept", 1, 0,
    String.raw`Suppose $A$ and $B$ are disjoint events with positive probabilities. Which statement must hold?`,
    String.raw`设事件 $A,B$ 互斥且概率均为正。下列哪一项一定成立？`,
    [
      [String.raw`$P(A\mid B)=P(A)$`, String.raw`$P(A\mid B)=P(A)$`],
      [String.raw`$P(A\cup B)=1$`, String.raw`$P(A\cup B)=1$`],
      [String.raw`$P(A\cap B)<P(A)P(B)$`, String.raw`$P(A\cap B)<P(A)P(B)$`],
      [String.raw`$P(A\mid B)$ is undefined.`, String.raw`$P(A\mid B)$ 无定义。`]
    ], 2,
    String.raw`互斥给出 $P(A\cap B)=0$，而概率乘积为正，故二者不独立。由于 $P(B)>0$，条件概率有定义且为零。两个互斥事件未必覆盖整个样本空间。`,
    String.raw`Disjointness gives $P(A\cap B)=0$, whereas $P(A)P(B)>0$, so independence fails. Since $P(B)>0$, the conditional probability is defined and equals zero. Disjoint events need not exhaust the sample space.`
  ],
  ["2.2", "proof", 1, 2,
    String.raw`Suppose $A,B,C$ are mutually independent events. Prove that $A\cup B$ and $C$ are independent.`,
    String.raw`设事件 $A,B,C$ 相互独立。证明 $A\cup B$ 与 $C$ 独立。`,
    null, null,
    String.raw`将 $(A\cup B)\cap C$ 写成 $(A\cap C)\cup(B\cap C)$。容斥法给出 $$P((A\cup B)\cap C)=P(A\cap C)+P(B\cap C)-P(A\cap B\cap C).$$ 相互独立使右侧等于 $[P(A)+P(B)-P(A)P(B)]P(C)$。再由 $P(A)P(B)=P(A\cap B)$，方括号等于 $P(A\cup B)$，满足独立性的乘积定义。分解三重交集需要相互独立。`,
    String.raw`Distribute the intersection to obtain $(A\cap C)\cup(B\cap C)$. Inclusion–exclusion gives $$P((A\cup B)\cap C)=P(A\cap C)+P(B\cap C)-P(A\cap B\cap C).$$ Mutual independence makes the right side $[P(A)+P(B)-P(A)P(B)]P(C)$. Since $P(A)P(B)=P(A\cap B)$, the bracket equals $P(A\cup B)$, proving the required factorization. The triple intersection uses mutual independence.`
  ],
  ["2.2", "proof", 2, 0,
    String.raw`Two fair coins are tossed independently. Let $A$ and $B$ indicate heads on the first and second coin, and let $C$ indicate equal outcomes. Prove pairwise independence and disprove mutual independence.`,
    String.raw`独立投掷两枚公平硬币。$A,B$ 分别表示第一、第二枚为正面，$C$ 表示两枚结果相同。证明三者两两独立，但并不相互独立。`,
    null, null,
    String.raw`四个等概率结果中，每个事件各含两个结果，故单个概率都为 $1/2$。任意一对事件的交集都只有两枚均正面，概率 $1/4=(1/2)^2$，两两独立。但三重交集也只有该结果，概率 $1/4\ne(1/2)^3$，故不相互独立。`,
    String.raw`Each event contains two of the four equiprobable outcomes, so each has probability $1/2$. Every pair intersects only at two heads, giving $1/4=(1/2)^2$. This proves pairwise independence. The triple intersection is still two heads, giving $1/4\ne(1/2)^3$, which disproves mutual independence.`
  ],
  ["2.2", "calc", 1, 0,
    String.raw`A component comes from supplier $A$ with probability $1/4$ and from $B$ otherwise. The respective defect rates are $0.08$ and $0.04$. Given a defect, what is the probability the component came from $A$?`,
    String.raw`某零件来自供应商 $A$ 的概率为 $1/4$，其余来自 $B$。两家次品率分别为 $0.08$ 和 $0.04$。已知零件为次品，它来自 $A$ 的概率是多少？`,
    [
      [String.raw`$2/5$`, String.raw`$2/5$`],
      [String.raw`$1/4$`, String.raw`$1/4$`],
      [String.raw`$2/3$`, String.raw`$2/3$`],
      [String.raw`$1/20$`, String.raw`$1/20$`]
    ], 0,
    String.raw`设 $D$ 表示次品。两条路径的联合概率为 $P(A\cap D)=0.25(0.08)=0.02$ 和 $P(B\cap D)=0.75(0.04)=0.03$。全概率公式给出 $P(D)=0.05$，故 $P(A\mid D)=0.02/0.05=2/5$。`,
    String.raw`Let $D$ denote a defect. The two joint probabilities are $P(A\cap D)=0.25(0.08)=0.02$ and $P(B\cap D)=0.75(0.04)=0.03$. Total probability gives $P(D)=0.05$, so $P(A\mid D)=0.02/0.05=2/5$.`
  ],
  ["2.2", "calc", 1, 7,
    String.raw`The infection rate in a population is $0.02$. A test gives either a positive or a negative result. The probability of a negative result is $0.01$ for an infected person and $0.97$ for an uninfected person. If a randomly selected person tests positive, what is the probability of infection? Give a fraction.`,
    String.raw`某人群中一种细菌的感染率为 $0.02$。检测结果只有阳性或阴性，感染者测出阴性的概率为 $0.01$，未感染者测出阴性的概率为 $0.97$。随机抽取一人，若结果为阳性，此人感染的概率是多少？用分数表示。`,
    [
      [String.raw`$99/100$`, String.raw`$99/100$`],
      [String.raw`$1/50$`, String.raw`$1/50$`],
      [String.raw`$49/82$`, String.raw`$49/82$`],
      [String.raw`$33/82$`, String.raw`$33/82$`]
    ], 3,
    String.raw`令 $D$ 表示感染，$E$ 表示阳性。各组分别取补，得 $P(E\mid D)=0.99$ 和 $P(E\mid D^c)=0.03$。根据全概率公式，$P(E)=0.02(0.99)+0.98(0.03)=0.0492$。由贝叶斯公式 $$P(D\mid E)=\frac{0.02(0.99)}{0.0492}=\frac{198}{492}=\frac{33}{82}.$$ 分母包括未感染者中的假阳性。`,
    String.raw`Write $D$ for infection and $E$ for a positive result. Taking complements within each group gives $P(E\mid D)=0.99$ and $P(E\mid D^c)=0.03$. Total probability yields $P(E)=0.02(0.99)+0.98(0.03)=0.0492$. Bayes' rule then gives $$P(D\mid E)=\frac{0.02(0.99)}{0.0492}=\frac{198}{492}=\frac{33}{82}.$$ The denominator includes false positives among uninfected people.`
  ],

  // 2.3
  ["2.3", "concept", 1, 0,
    String.raw`A random variable has density $f(x)=4$ for $0<x<1/4$ and zero elsewhere. Which statement is correct?`,
    String.raw`随机变量的密度在 $0<x<1/4$ 上为 $f(x)=4$，其余处为零。下列说法何者正确？`,
    [
      [String.raw`This cannot be a density because it exceeds one.`, String.raw`密度超过一，因此不可能是密度函数。`],
      [String.raw`$P(X=1/8)=0$ and $P(0<X\le 1/8)=1/2$.`, String.raw`$P(X=1/8)=0$ 且 $P(0<X\le 1/8)=1/2$。`],
      [String.raw`$P(X=1/8)=1/2$.`, String.raw`$P(X=1/8)=1/2$.`],
      [String.raw`$P(0<X<1/4)=1/4$.`, String.raw`$P(0<X<1/4)=1/4$.`]
    ], 1,
    String.raw`密度非负，总积分为 $4(1/4)=1$，故合法。单点的积分为零，前半段区间的概率为 $\int_0^{1/8}4\,dx=1/2$。密度高度可以超过一。`,
    String.raw`The density is nonnegative and integrates to $4(1/4)=1$. A singleton has integral zero, while the first half of the interval has probability $\int_0^{1/8}4\,dx=1/2$. The height of a density can exceed one.`
  ],
  ["2.3", "proof", 1, 0,
    String.raw`For a real random variable $X$, let $F(t)=P(X\le t)$. Prove that $F$ is nondecreasing and right-continuous and that $P(a<X\le b)=F(b)-F(a)$ for $a<b$. What are its limits at infinity?`,
    String.raw`实随机变量 $X$ 的分布函数为 $F(t)=P(X\le t)$。证明 $F$ 单调不减、右连续，且当 $a<b$ 时有 $P(a<X\le b)=F(b)-F(a)$。求它在正、负无穷处的极限。`,
    null, null,
    String.raw`随机变量的定义保证 $\{X\le t\}$ 是事件。若 $a<b$，则 $\{X\le a\}\subseteq\{X\le b\}$。由概率的单调性，$F(a)\le F(b)$。任取 $t_n\downarrow t$，事件 $\{X\le t_n\}$ 递减到 $\{X\le t\}$，故概率的递减连续性给出 $F(t_n)\to F(t)$。把 $\{X\le b\}$ 拆成 $\{X\le a\}$ 与 $\{a<X\le b\}$ 的不交并，取概率后移项即可得到区间公式。令 $n\to\infty$，$\{X\le n\}$ 扩大至 $\Omega$，而 $\{X\le -n\}$ 缩至空集。由单调性，两端极限为 $F(+\infty)=1$、$F(-\infty)=0$。`,
    String.raw`Measurability makes $\{X\le t\}$ an event. If $a<b$, then $\{X\le a\}\subseteq\{X\le b\}$, so monotonicity of probability gives $F(a)\le F(b)$. For any $t_n\downarrow t$, the events $\{X\le t_n\}$ decrease to $\{X\le t\}$. Continuity from above yields $F(t_n)\to F(t)$. The event $\{X\le b\}$ is the disjoint union of $\{X\le a\}$ and $\{a<X\le b\}$, giving the difference formula. As $n\to\infty$, $\{X\le n\}$ increases to $\Omega$ and $\{X\le -n\}$ decreases to the empty set. Monotonicity gives $F(+\infty)=1$ and $F(-\infty)=0$.`
  ],
  ["2.3", "calc", 1, 0,
    String.raw`In independent Bernoulli trials with success probability $1/3$, let $S$ count successes in the first four trials and $T$ be the trial of the first success. Which pair is $(P(S=1),P(T=4))$?`,
    String.raw`独立伯努利试验每次成功的概率为 $1/3$。令 $S$ 为前四次的成功数，$T$ 为首次成功所在的试验次数。求 $(P(S=1),P(T=4))$。`,
    [
      [String.raw`$(8/81,8/81)$`, String.raw`$(8/81,8/81)$`],
      [String.raw`$(32/81,16/81)$`, String.raw`$(32/81,16/81)$`],
      [String.raw`$(32/81,8/81)$`, String.raw`$(32/81,8/81)$`],
      [String.raw`$(4/9,1/3)$`, String.raw`$(4/9,1/3)$`]
    ], 2,
    String.raw`每个含一次成功、三次失败的指定序列概率为 $(1/3)(2/3)^3=8/81$。$S=1$ 允许成功在四个位置，故二项概率是 $4(8/81)=32/81$。$T=4$ 只允许最后一次成功，故几何概率为 $8/81$。`,
    String.raw`Any specified sequence with one success and three failures has probability $(1/3)(2/3)^3=8/81$. There are four possible success positions for $S=1$, so the binomial probability is $4(8/81)=32/81$. Only the last position is allowed for $T=4$, giving the geometric probability $8/81$.`
  ],
  ["2.3", "calc", 1, 0,
    String.raw`Let $X$ have exponential density $2e^{-2x}$ on $x\ge0$. Find $P(X>3\mid X>1)$.`,
    String.raw`设 $X$ 在 $x\ge0$ 上服从密度为 $2e^{-2x}$ 的指数分布。求 $P(X>3\mid X>1)$。`,
    [
      [String.raw`$e^{-4}$`, String.raw`$e^{-4}$`],
      [String.raw`$e^{-6}$`, String.raw`$e^{-6}$`],
      [String.raw`$e^{-2}$`, String.raw`$e^{-2}$`],
      [String.raw`$1-e^{-4}$`, String.raw`$1-e^{-4}$`]
    ], 0,
    String.raw`积分得 $P(X>t)=\int_t^\infty2e^{-2x}\,dx=e^{-2t}$。因为 $\{X>3\}\subseteq\{X>1\}$，所以条件概率为 $e^{-6}/e^{-2}=e^{-4}$，只与额外等待的两单位时间有关。`,
    String.raw`Integration gives $P(X>t)=\int_t^\infty2e^{-2x}\,dx=e^{-2t}$. Since $\{X>3\}\subseteq\{X>1\}$, the conditional probability is $e^{-6}/e^{-2}=e^{-4}$. Only the two additional time units matter.`
  ],
  ["2.3", "proof", 2, 0,
    String.raw`Suppose $f_{X,Y}(x,y)=2$ for $0<x<y<1$ and zero elsewhere. Find both marginal densities and $f_{X\mid Y}(x\mid y)$ for $0<y<1$. Are $X$ and $Y$ independent?`,
    String.raw`设联合密度在 $0<x<y<1$ 时为 $f_{X,Y}(x,y)=2$，其余处为零。求两个边缘密度及 $0<y<1$ 时的条件密度 $f_{X\mid Y}(x\mid y)$。判断 $X,Y$ 是否独立。`,
    null, null,
    String.raw`固定 $x$ 时，$y$ 从 $x$ 到 $1$，所以 $f_X(x)=\int_x^1 2\,dy=2(1-x)$。固定 $y$ 时，$x$ 从 $0$ 到 $y$，所以 $f_Y(y)=\int_0^y 2\,dx=2y$。两者在 $(0,1)$ 外为零。相除得 $f_{X\mid Y}(x\mid y)=1/y$ 对 $0<x<y$ 成立，其他 $x$ 处为零。条件分布的范围随 $y$ 变化，不等于固定的边缘分布，故不独立。从联合分布函数 $F_{X,Y}(x,y)=P(X\le x,Y\le y)$ 出发，令 $y\to+\infty$ 也能得到边缘分布函数 $F_X(x)$。`,
    String.raw`For fixed $x$, integrate over $x<y<1$ to get $f_X(x)=\int_x^1 2\,dy=2(1-x)$. For fixed $y$, integrate over $0<x<y$ to get $f_Y(y)=\int_0^y 2\,dx=2y$. Both vanish outside $(0,1)$. Dividing gives $f_{X\mid Y}(x\mid y)=1/y$ for $0<x<y$, zero otherwise. The conditional support changes with $y$ instead of matching the fixed marginal distribution, so independence fails. Equivalently, in the joint CDF $F_{X,Y}(x,y)=P(X\le x,Y\le y)$, letting $y\to+\infty$ gives the marginal CDF $F_X(x)$.`
  ],

  // 2.4
  ["2.4", "concept", 1, 0,
    String.raw`Let $\mathbf{1}_A$ and $\mathbf{1}_B$ denote indicators of two events. No independence is assumed. Which identity always holds?`,
    String.raw`设 $\mathbf{1}_A$ 和 $\mathbf{1}_B$ 为两个事件的指示变量，不假设独立。哪个恒等式总成立？`,
    [
      [String.raw`$\mathbb{E}[\mathbf{1}_A\mathbf{1}_B]=P(A)P(B)$`, String.raw`$\mathbb{E}[\mathbf{1}_A\mathbf{1}_B]=P(A)P(B)$`],
      [String.raw`$\operatorname{Var}(\mathbf{1}_A)=P(A)^2$`, String.raw`$\operatorname{Var}(\mathbf{1}_A)=P(A)^2$`],
      [String.raw`$\mathbb{E}[\mathbf{1}_A+\mathbf{1}_B]=P(A\cup B)$`, String.raw`$\mathbb{E}[\mathbf{1}_A+\mathbf{1}_B]=P(A\cup B)$`],
      [String.raw`$\mathbb{E}[2\mathbf{1}_A-\mathbf{1}_B]=2P(A)-P(B)$`, String.raw`$\mathbb{E}[2\mathbf{1}_A-\mathbf{1}_B]=2P(A)-P(B)$`]
    ], 3,
    String.raw`指示变量的期望是对应事件的概率，利用期望的线性性得 $\mathbb E[2\mathbf1_A-\mathbf1_B]=2P(A)-P(B)$。乘积的期望为 $P(A\cap B)$，和的期望为 $P(A)+P(B)$。若 $p=P(A)$，由 $\mathbf{1}_A^2=\mathbf{1}_A$ 得方差为 $p-p^2$。`,
    String.raw`Indicator expectations equal event probabilities. Linearity therefore gives $\mathbb E[2\mathbf1_A-\mathbf1_B]=2P(A)-P(B)$. The product has expectation $P(A\cap B)$, and the sum has expectation $P(A)+P(B)$. For $p=P(A)$, the identity $\mathbf{1}_A^2=\mathbf{1}_A$ yields variance $p-p^2$.`
  ],
  ["2.4", "calc", 1, 0,
    String.raw`Suppose $\operatorname{Var}(X)=4$, $\operatorname{Var}(Y)=9$, and $\operatorname{Cov}(X,Y)=2$. Find $\operatorname{Var}(2X-Y+5)$.`,
    String.raw`已知 $\operatorname{Var}(X)=4$、$\operatorname{Var}(Y)=9$、$\operatorname{Cov}(X,Y)=2$。求 $\operatorname{Var}(2X-Y+5)$。`,
    [
      [String.raw`$25$`, String.raw`$25$`],
      [String.raw`$17$`, String.raw`$17$`],
      [String.raw`$33$`, String.raw`$33$`],
      [String.raw`$21$`, String.raw`$21$`]
    ], 1,
    String.raw`加常数不改变方差。把两个变量各自中心化后展开平方，得到 $4\operatorname{Var}(X)+\operatorname{Var}(Y)-4\operatorname{Cov}(X,Y)=16+9-8=17$。交叉项系数为 $2(2)(-1)$。`,
    String.raw`Shifting by a constant does not affect variance. Center each variable and expand the square to get $4\operatorname{Var}(X)+\operatorname{Var}(Y)-4\operatorname{Cov}(X,Y)=16+9-8=17$. The cross coefficient is $2(2)(-1)$.`
  ],
  ["2.4", "proof", 1, 0,
    String.raw`Let $X$ be uniform on $\{-2,0,2\}$ and let $Y=X^2$. Show that $X$ and $Y$ have zero covariance but are dependent.`,
    String.raw`设 $X$ 在 $\{-2,0,2\}$ 上等概率取值，令 $Y=X^2$。证明 $X,Y$ 的协方差为零，但二者不独立。`,
    null, null,
    String.raw`由对称性，$\mathbb E X=(-2+0+2)/3=0$，$\mathbb E(XY)=\mathbb E X^3=(-8+0+8)/3=0$。故 $\operatorname{Cov}(X,Y)=\mathbb E(XY)-\mathbb E X\,\mathbb E Y=0$。然而 $P(X=0,Y=0)=1/3$，两个边缘概率之积仅为 $1/9$，独立性的乘积条件不成立。`,
    String.raw`Symmetry gives $\mathbb E X=(-2+0+2)/3=0$ and $\mathbb E(XY)=\mathbb E X^3=(-8+0+8)/3=0$. Thus $\operatorname{Cov}(X,Y)=\mathbb E(XY)-\mathbb E X\,\mathbb E Y=0$. But $P(X=0,Y=0)=1/3$ while the product of the two marginal probabilities is only $1/9$, violating independence.`
  ],
  ["2.4", "calc", 1, 0,
    String.raw`Let $X,Y$ be independent Bernoulli variables with success probability $0<p<1$. Which pair gives the moment-generating function of $S=X+Y$ and $\mathbb E S$?`,
    String.raw`设 $X,Y$ 为独立的伯努利变量，成功概率均为 $p$，其中 $0<p<1$。哪一对分别给出 $S=X+Y$ 的矩母函数和 $\mathbb E S$？`,
    [
      [String.raw`$(1-p+pe^{2t},\,2p)$`, String.raw`$(1-p+pe^{2t},\,2p)$`],
      [String.raw`$(2(1-p+pe^t),\,2p)$`, String.raw`$(2(1-p+pe^t),\,2p)$`],
      [String.raw`$((1-p+pe^t)^2,\,2p)$`, String.raw`$((1-p+pe^t)^2,\,2p)$`],
      [String.raw`$((1-p+pe^t)^2,\,p^2)$`, String.raw`$((1-p+pe^t)^2,\,p^2)$`]
    ], 2,
    String.raw`单个变量的矩母函数为 $M(t)=(1-p)e^0+pe^t$。独立性使 $\mathbb E(e^{tX}e^{tY})=M(t)^2$。在 $t=0$ 求一阶导数，得到 $2M(0)M'(0)=2p$。`,
    String.raw`One variable has MGF $M(t)=(1-p)e^0+pe^t$. Independence gives $\mathbb E(e^{tX}e^{tY})=M(t)^2$. Differentiating once at zero yields $2M(0)M'(0)=2p$.`
  ],
  ["2.4", "proof", 2, 4,
    String.raw`Define $\psi(t)=\mathbb E e^{tX}=\int_{\mathbb R}e^{tx}\,dF_X(x)$ wherever finite. For a positive integer $k$, prove $\mathbb E X^k=\psi^{(k)}(0)$ assuming a finite $k$th absolute moment and that $\psi$ is finite on an open interval around zero. Explain why the moment assumption alone is insufficient.`,
    String.raw`在期望有限处定义 $\psi(t)=\mathbb E e^{tX}=\int_{\mathbb R}e^{tx}\,dF_X(x)$。设正整数 $k$ 对应的绝对矩有限，并补充假设 $\psi$ 在零点的某个开邻域有限。证明 $\mathbb E X^k=\psi^{(k)}(0)$，并解释为何单有矩存在还不够。`,
    null, null,
    String.raw`固定 $x$ 时，$e^{tx}$ 对 $t$ 求 $j$ 次导得 $x^je^{tx}$。取 $a>0$ 使 $\psi(\pm a)$ 有限，则 $\mathbb E e^{a|X|}\le\psi(a)+\psi(-a)<\infty$。当 $|t|\le a/2$ 且 $1\le j\le k$ 时，$$|X|^je^{tX}\le C_je^{a|X|},\qquad C_j=\sup_{u\ge0}u^je^{-au/2}<\infty.$$ 由中值定理，逐次求导的差商也有上述可积控制，故可由支配收敛定理将求导移入期望。代入 $t=0$ 得 $\psi^{(k)}(0)=\mathbb E[X^ke^0]=\mathbb E X^k$。原卷只假设矩存在。若 $P(X=m)=c/m^{k+2}$，$m=1,2,\ldots$，其中 $c$ 使概率和为一，则 $\mathbb E X^k=c\sum_m m^{-2}<\infty$，但任意 $t>0$ 都使 $ce^{tm}/m^{k+2}$ 不趋于零，矩母函数在零点右侧发散。`,
    String.raw`For fixed $x$, the $j$th derivative of $e^{tx}$ is $x^je^{tx}$. Choose $a>0$ with both $\psi(\pm a)$ finite. Then $\mathbb E e^{a|X|}\le\psi(a)+\psi(-a)<\infty$. For $|t|\le a/2$ and $1\le j\le k$, $$|X|^je^{tX}\le C_je^{a|X|},\qquad C_j=\sup_{u\ge0}u^je^{-au/2}<\infty.$$ The mean value theorem gives the same integrable bound for each difference quotient near zero. Repeated dominated convergence yields $\psi^{(k)}(t)=\mathbb E[X^ke^{tX}]$. Set $t=0$ to obtain the moment. The original moment-only assumption fails for $P(X=m)=c/m^{k+2}$, $m=1,2,\ldots$, with normalizing constant $c$. The moment $c\sum_m m^{-2}$ is finite, yet for every $t>0$ the terms $ce^{tm}/m^{k+2}$ do not approach zero, so the MGF diverges there.`
  ],

  // 2.5
  ["2.5", "concept", 1, 0,
    String.raw`An unknown $p\in[0,1]$ is the success probability of independent Bernoulli trials. Which claim about likelihood and estimation is correct?`,
    String.raw`独立伯努利试验的成功概率是未知的 $p\in[0,1]$。关于似然与估计，哪项正确？`,
    [
      [String.raw`The estimator is a function of the data, and its value for ten successes in ten trials is $1$ under maximum likelihood.`, String.raw`估计量是数据的函数，十次均成功时最大似然估计值为 $1$。`],
      [String.raw`The likelihood must integrate to one over $p$.`, String.raw`似然对 $p$ 积分必须等于一。`],
      [String.raw`The log-likelihood and likelihood generally have different maximizers on the positive-likelihood region.`, String.raw`在似然为正的区域，对数似然与似然的最大点通常不同。`],
      [String.raw`Recording the number of successes instead of their order changes the MLE.`, String.raw`只记录成功总数而忽略顺序会改变最大似然估计值。`]
    ], 0,
    String.raw`若 $n$ 次中成功 $s$ 次，似然正比于 $p^s(1-p)^{n-s}$。只记录总数会增加与 $p$ 无关的组合因子。似然无需对参数归一化，取对数也保持大小顺序。当 $0<s<n$ 时，对数似然的导数 $(s-np)/[p(1-p)]$ 在 $s/n$ 处由正变负。全失败时似然 $(1-p)^n$ 在 $0$ 最大，全成功时似然 $p^n$ 在 $1$ 最大。估计量统一为 $S/n$。`,
    String.raw`With $s$ successes in $n$ trials, likelihood is proportional to $p^s(1-p)^{n-s}$. Counting successes adds only a constant binomial factor. Likelihood need not integrate to one over the parameter, and the logarithm preserves order. For $0<s<n$, the log likelihood derivative $(s-np)/[p(1-p)]$ changes from positive to negative at $s/n$. All failures give $(1-p)^n$ with maximum at $0$, and all successes give $p^n$ with maximum at $1$. In every case the estimator is $S/n$.`
  ],
  ["2.5", "calc", 2, 5,
    String.raw`Let $X_1,\ldots,X_n$ be an independent sample from the geometric mass function $p(x;\theta)=(1-\theta)^{x-1}\theta$, $x=1,2,\ldots$, $0<\theta\le1$. What is the maximum likelihood estimator of $\theta$?`,
    String.raw`设 $X_1,\ldots,X_n$ 是几何分布的独立样本，概率质量函数为 $p(x;\theta)=(1-\theta)^{x-1}\theta$，$x=1,2,\ldots$，$0<\theta\le1$。求 $\theta$ 的最大似然估计量。`,
    [
      [String.raw`$\bar X$`, String.raw`$\bar X$`],
      [String.raw`$1/(1+\bar X)$`, String.raw`$1/(1+\bar X)$`],
      [String.raw`$1/\bar X$`, String.raw`$1/\bar X$`],
      [String.raw`$1-1/\bar X$`, String.raw`$1-1/\bar X$`]
    ], 2,
    String.raw`记 $s=\sum_i x_i$。每个样本恰有一次成功及 $x_i-1$ 次失败，故 $L(\theta)=\theta^n(1-\theta)^{s-n}$。若 $s>n$，则 $$\ell'(\theta)=\frac n\theta-\frac{s-n}{1-\theta}=\frac{n-s\theta}{\theta(1-\theta)}.$$ 导数在 $n/s$ 处由正转负，故估计量为 $n/\sum_i X_i=1/\bar X$。若 $s=n$，似然为 $\theta^n$，在 $1$ 达到最大，公式仍成立。`,
    String.raw`Write $s=\sum_i x_i$. Each observation has one success and $x_i-1$ failures, so $L(\theta)=\theta^n(1-\theta)^{s-n}$. For $s>n$, $$\ell'(\theta)=\frac n\theta-\frac{s-n}{1-\theta}=\frac{n-s\theta}{\theta(1-\theta)}.$$ The derivative changes from positive to negative at $n/s$, giving $n/\sum_iX_i=1/\bar X$. When $s=n$, $\theta^n$ is maximized at $1$, agreeing with the same formula.`
  ],
  ["2.5", "proof", 2, 0,
    String.raw`For $n>1$ independent observations from $N(\mu,v)$ with unknown mean and variance $v>0$, suppose the observations are not all equal. Derive both MLEs. Explain why the unbiased variance estimator uses $n-1$.`,
    String.raw`设 $n>1$ 个相互独立的观测来自 $N(\mu,v)$，均值和方差 $v>0$ 都未知，观测值不全相等。推导两个参数的最大似然估计，并说明无偏方差估计为何用 $n-1$ 作分母。`,
    null, null,
    String.raw`记 $Q=\sum_i(x_i-\bar x)^2$。展开平方并利用 $\sum_i(x_i-\bar x)=0$，得 $$\ell=C-\frac n2\ln v-\frac{Q+n(\bar x-\mu)^2}{2v}.$$ 固定 $v$ 时，唯一最大点为 $\hat\mu=\bar x$。代回后对 $v$ 求导得 $(Q-nv)/(2v^2)$，在 $\hat v=Q/n>0$ 处由正转负。再由同一平方和分解，$\mathbb E Q=nv-n\operatorname{Var}(\bar X)=nv-v=(n-1)v$，因此 $Q/(n-1)$ 才无偏。若额外要求 $\mu\ge0$，需最小化 $(\mu-\bar x)^2$，故取 $\max(0,\bar x)$。若取消观测值不全相等的假设且 $Q=0$，原无约束模型在 $\mu=\bar x$、$v\downarrow0$ 时似然无界。`,
    String.raw`Put $Q=\sum_i(x_i-\bar x)^2$. Expanding and using $\sum_i(x_i-\bar x)=0$ gives $$\ell=C-\frac n2\ln v-\frac{Q+n(\bar x-\mu)^2}{2v}.$$ At fixed $v$ the maximum occurs at $\hat\mu=\bar x$. The remaining derivative in $v$ is $(Q-nv)/(2v^2)$, changing from positive to negative at $\hat v=Q/n>0$. The same decomposition gives $\mathbb E Q=nv-n\operatorname{Var}(\bar X)=nv-v=(n-1)v$. Thus $Q/(n-1)$ is unbiased. If $\mu\ge0$ is imposed, minimizing $(\mu-\bar x)^2$ gives $\max(0,\bar x)$. If all observations coincide, $Q=0$ and the original unrestricted likelihood is unbounded as $v\downarrow0$ with $\mu=\bar x$.`
  ],
  ["2.5", "calc", 1, 6,
    String.raw`The density of $X$ is $2x$ on $[0,1]$ and zero elsewhere. For $0<x<1$ and $y=1,2,\ldots$, $P(Y=y\mid X=x)=x(1-x)^{y-1}$. What is the MAP estimate of $X$ given $Y=2$?`,
    String.raw`$X$ 的密度在 $[0,1]$ 上为 $2x$，其余处为零。当 $0<x<1$ 时，给定 $X=x$ 后，$P(Y=y\mid X=x)=x(1-x)^{y-1}$，$y=1,2,\ldots$。已知 $Y=2$，$X$ 的最大后验估计是多少？`,
    [
      [String.raw`$1/3$`, String.raw`$1/3$`],
      [String.raw`$1/2$`, String.raw`$1/2$`],
      [String.raw`$3/4$`, String.raw`$3/4$`],
      [String.raw`$2/3$`, String.raw`$2/3$`]
    ], 3,
    String.raw`固定 $Y=2$，似然为 $x(1-x)$，乘一次先验密度 $2x$ 得 $2x^2(1-x)$。归一化常数为 $\int_0^1 2x^2(1-x)\,dx=1/6$，故后验密度为 $12x^2(1-x)$。其导数为 $12x(2-3x)$，在 $2/3$ 处由正转负，两端的密度极限均为零，故最大点为 $2/3$。`,
    String.raw`For $Y=2$, multiply the likelihood $x(1-x)$ by the prior density $2x$ once to get $2x^2(1-x)$. Its integral on $[0,1]$ is $1/6$, giving posterior density $12x^2(1-x)$. The derivative $12x(2-3x)$ changes from positive to negative at $2/3$, and the density tends to zero at both endpoints. The mode is $2/3$.`
  ],
  ["2.5", "calc", 1, 0,
    String.raw`Two conditionally independent observations from $N(\mu,4)$ are $2$ and $4$. With prior $\mu\sim N(0,1)$, find the MAP estimate.`,
    String.raw`给定 $\mu$ 后两个条件独立的观测服从 $N(\mu,4)$，观察值为 $2,4$。先验为 $\mu\sim N(0,1)$，求最大后验估计。`,
    [
      [String.raw`$3$`, String.raw`$3$`],
      [String.raw`$1$`, String.raw`$1$`],
      [String.raw`$2$`, String.raw`$2$`],
      [String.raw`$3/2$`, String.raw`$3/2$`]
    ], 1,
    String.raw`忽略常数，负对数后验为 $J=[(2-\mu)^2+(4-\mu)^2]/8+\mu^2/2$。求导得 $J'=(2\mu-6)/4+\mu$，令其为零得到 $\mu=1$。二阶导数为 $3/2>0$，故这是负对数后验唯一的最小点。一般地，观测方差为 $\sigma^2$、先验为 $N(\mu_0,\tau^2)$ 时，同理得到 $\hat\mu=(n\bar x/\sigma^2+\mu_0/\tau^2)/(n/\sigma^2+1/\tau^2)$。先验方差越小，就越偏向先验均值。`,
    String.raw`Ignoring constants, the negative log posterior is $J=[(2-\mu)^2+(4-\mu)^2]/8+\mu^2/2$. Thus $J'=(2\mu-6)/4+\mu$, which vanishes at $\mu=1$. Since $J''=3/2>0$, this uniquely minimizes the negative log posterior. More generally, observation variance $\sigma^2$ and prior $N(\mu_0,\tau^2)$ give $\hat\mu=(n\bar x/\sigma^2+\mu_0/\tau^2)/(n/\sigma^2+1/\tau^2)$. A smaller prior variance puts more weight on the prior mean.`
  ],

  // 2.6
  ["2.6", "concept", 1, 0,
    String.raw`Consider linear regression with residuals $r_i=y_i-\theta^\top x_i$ and independent $N(0,\sigma_i^2)$ errors with known positive variances. Write the MLE objective as $\sum_i w_i r_i^2$. If the variances all equal $\sigma^2$ and the prior is $N(0,\tau^2 I)$, write the MAP objective as $\sum_i r_i^2+\lambda\|\theta\|_2^2$. Which pair $(w_i,\lambda)$ works for all positive variances?`,
    String.raw`在线性回归中，令残差 $r_i=y_i-\theta^\top x_i$。误差相互独立，各自服从 $N(0,\sigma_i^2)$，方差已知且为正。将最大似然估计的目标写成 $\sum_i w_i r_i^2$。若各方差均为 $\sigma^2$，且先验为 $N(0,\tau^2 I)$，将最大后验估计的目标写成 $\sum_i r_i^2+\lambda\|\theta\|_2^2$。哪组 $(w_i,\lambda)$ 对任意正方差都适用？`,
    [
      [String.raw`$(\sigma_i^2,\sigma^2/\tau^2)$`, String.raw`$(\sigma_i^2,\sigma^2/\tau^2)$`],
      [String.raw`$(1/\sigma_i^2,\tau^2/\sigma^2)$`, String.raw`$(1/\sigma_i^2,\tau^2/\sigma^2)$`],
      [String.raw`$(1/\sigma_i^2,\sigma^2/\tau^2)$`, String.raw`$(1/\sigma_i^2,\sigma^2/\tau^2)$`],
      [String.raw`$(1/\sigma_i,\sigma/\tau)$`, String.raw`$(1/\sigma_i,\sigma/\tau)$`]
    ], 2,
    String.raw`将各正态密度相乘，再取负对数，得到 $\sum_i[\ln(\sqrt{2\pi}\sigma_i)+r_i^2/(2\sigma_i^2)]$。第一项与参数无关，舍去后同乘 $2$，剩下按方差倒数加权的平方和。若所有方差相同，才可统一去掉权重。等方差时，加上高斯先验产生的 $\|\theta\|_2^2/(2\tau^2)$ 后，同乘 $2\sigma^2$，得岭回归目标 $\|y-X\theta\|_2^2+(\sigma^2/\tau^2)\|\theta\|_2^2$。`,
    String.raw`Multiplying the Gaussian densities and taking negative logs gives $\sum_i[\ln(\sqrt{2\pi}\sigma_i)+r_i^2/(2\sigma_i^2)]$. Drop the parameter-independent term and multiply by $2$ to obtain the inverse-variance weighted sum of squares. A common variance would allow the weights to cancel. With common variance, add the Gaussian prior term $\|\theta\|_2^2/(2\tau^2)$ to the negative log likelihood and multiply by $2\sigma^2$. This gives the ridge objective $\|y-X\theta\|_2^2+(\sigma^2/\tau^2)\|\theta\|_2^2$.`
  ],
  ["2.6", "proof", 2, 8,
    String.raw`For data $(x_i,y_i)_{i=1}^n$ with $x_i\in\mathbb R^d$, suppose $y_i=\theta^\top x_i+\epsilon_i$. The independent errors have Laplace density $p(u)=e^{-|u|/b}/(2b)$ with $b>0$. The prior coordinates are independent with densities $p(\theta_j)=e^{-|\theta_j|/b_\theta}/(2b_\theta)$ and $b_\theta>0$. Use MAP estimation to derive the training objective for $\theta$.`,
    String.raw`给定数据 $(x_i,y_i)_{i=1}^n$，其中 $x_i\in\mathbb R^d$，设 $y_i=\theta^\top x_i+\epsilon_i$。误差独立，拉普拉斯密度为 $p(u)=e^{-|u|/b}/(2b)$，$b>0$。先验各坐标独立，密度为 $p(\theta_j)=e^{-|\theta_j|/b_\theta}/(2b_\theta)$，$b_\theta>0$。请从最大后验估计推导 $\theta$ 的训练目标。`,
    null, null,
    String.raw`令 $r_i=y_i-\theta^\top x_i$，则似然为 $(2b)^{-n}\exp(-\sum_i|r_i|/b)$。对 $d$ 个参数分量相乘，先验为 $(2b_\theta)^{-d}\exp(-\sum_j|\theta_j|/b_\theta)$。所有样本共用一个参数向量，整个先验只乘一次。后验正比于似然与先验的乘积。取负对数，删去常数，再乘 $b>0$，得到 $$\min_\theta\left\{\sum_{i=1}^n|y_i-\theta^\top x_i|+\frac{b}{b_\theta}\|\theta\|_1\right\}.$$ 若用平均绝对误差，正则系数也须除以 $n$。取正值的是尺度，参数分量可以为负。`,
    String.raw`Put $r_i=y_i-\theta^\top x_i$. The likelihood is $(2b)^{-n}\exp(-\sum_i|r_i|/b)$. The product over the $d$ coordinates gives the prior $(2b_\theta)^{-d}\exp(-\sum_j|\theta_j|/b_\theta)$. All observations share one parameter vector, so this prior appears once. Multiply likelihood by prior, take negative logs, drop constants, and multiply by $b>0$. The equivalent objective is $$\min_\theta\left\{\sum_{i=1}^n|y_i-\theta^\top x_i|+\frac{b}{b_\theta}\|\theta\|_1\right\}.$$ If using mean absolute error, divide the penalty coefficient by $n$ as well. The scales are positive, while components of $\theta$ may be negative.`
  ],
  ["2.6", "calc", 1, 0,
    String.raw`A naive Bayes model has $P(Y=1)=1/3$ and $P(Y=0)=2/3$. For a given observation, the two feature likelihoods are $0.6,0.5$ in class $1$ and $0.2,0.5$ in class $0$. Find $P(Y=1\mid x)$.`,
    String.raw`朴素贝叶斯模型中 $P(Y=1)=1/3$，$P(Y=0)=2/3$。对于某次观测，两个特征在类别 $1$ 下的似然分别为 $0.6,0.5$，在类别 $0$ 下分别为 $0.2,0.5$。求 $P(Y=1\mid x)$。`,
    [
      [String.raw`$3/5$`, String.raw`$3/5$`],
      [String.raw`$3/4$`, String.raw`$3/4$`],
      [String.raw`$1/3$`, String.raw`$1/3$`],
      [String.raw`$1/10$`, String.raw`$1/10$`]
    ], 0,
    String.raw`给定类别后，朴素贝叶斯假设两个特征条件独立。故类别 $1$ 和 $0$ 的未归一化权重分别为 $(1/3)(0.6)(0.5)=1/10$ 与 $(2/3)(0.2)(0.5)=1/15$。归一化得 $(1/10)/(1/10+1/15)=3/5$。`,
    String.raw`Naive Bayes assumes conditional independence given the class. The unnormalized weights for classes $1$ and $0$ are $(1/3)(0.6)(0.5)=1/10$ and $(2/3)(0.2)(0.5)=1/15$. Normalization gives $(1/10)/(1/10+1/15)=3/5$.`
  ],
  ["2.6", "calc", 1, 0,
    String.raw`A categorical feature takes three values with observed counts $2,3,5$ in ten independent samples from one class. With no smoothing, what is its maximum likelihood probability vector in that class?`,
    String.raw`在同一类别的十个独立样本中，某离散特征的三个取值分别出现 $2,3,5$ 次。若不进行平滑，该类别下的最大似然概率向量是多少？`,
    [
      [String.raw`$(1/3,1/3,1/3)$`, String.raw`$(1/3,1/3,1/3)$`],
      [String.raw`$(3/13,4/13,6/13)$`, String.raw`$(3/13,4/13,6/13)$`],
      [String.raw`$(1/2,3/10,1/5)$`, String.raw`$(1/2,3/10,1/5)$`],
      [String.raw`$(1/5,3/10,1/2)$`, String.raw`$(1/5,3/10,1/2)$`]
    ], 3,
    String.raw`记频数为 $n_j$。最大化 $\sum_j n_j\ln q_j$，约束为 $\sum_jq_j=1$。减去乘子项 $\lambda(\sum_j q_j-1)$ 后求导得 $q_j=n_j/\lambda$。对各项求和得 $\lambda=10$。频数均为正且对数似然严格凹，故唯一最大点为 $(2,3,5)/10$。`,
    String.raw`Write the counts as $n_j$. Maximize $\sum_j n_j\ln q_j$ subject to $\sum_jq_j=1$. Subtracting $\lambda(\sum_jq_j-1)$ and differentiating gives $q_j=n_j/\lambda$. Summing gives $\lambda=10$. Positive counts and strict concavity give the unique maximum at $(2,3,5)/10$.`
  ],
  ["2.6", "proof", 2, 0,
    String.raw`Suppose each point has an unknown class label $z_i$ with equal class priors and $x_i\mid z_i\sim N(c_{z_i},\sigma^2 I)$, independently across points, with fixed $\sigma>0$. Derive the two $k$-means updates by maximizing the joint likelihood over labels and centers. Why can one full iteration never increase the squared-distance objective?`,
    String.raw`各点的类别标签 $z_i$ 未知，各类先验相同，且 $x_i\mid z_i\sim N(c_{z_i},\sigma^2 I)$，各点独立，$\sigma>0$ 固定。通过对标签和中心极大化联合似然，推导 $k$ 均值算法的两步更新。为什么一轮更新不会增大距离平方和？`,
    null, null,
    String.raw`取联合概率的负对数，类别先验与密度常数都不随标签和中心变化。去掉常数并乘 $2\sigma^2$ 得 $J=\sum_i\|x_i-c_{z_i}\|^2$。固定中心时，每个 $z_i$ 取使距离最小的类别。固定标签后，对非空簇 $C_j$，梯度为 $2\sum_{i\in C_j}(c_j-x_i)$，令其为零得 $c_j=\sum_{i\in C_j}x_i/|C_j|$。二阶矩阵 $2|C_j|I$ 正定，故是最小点。空簇中心可保持不动。两步均固定一组变量并最小化另一组，故目标不增，但未保证全局最优。`,
    String.raw`Take negative logs of the joint likelihood. The equal priors and density constants do not vary with the labels or centers. Removing constants and multiplying by $2\sigma^2$ gives $J=\sum_i\|x_i-c_{z_i}\|^2$. At fixed centers, assign each point to a nearest center. At fixed labels, the gradient for nonempty cluster $C_j$ is $2\sum_{i\in C_j}(c_j-x_i)$. Setting it to zero gives $c_j=\sum_{i\in C_j}x_i/|C_j|$, a minimum since $2|C_j|I$ is positive definite. Empty centers may stay fixed. Each update minimizes over one block, so neither can increase the objective. Global optimality is not guaranteed.`
  ],

  // 2.7
  ["2.7", "concept", 1, 0,
    String.raw`A test rejects on a region $R$. Its maximum rejection probability under $H_0$ is $0.04$. At a particular alternative $\theta_1$, it rejects with probability $0.82$. What are its size and its Type II error probability at $\theta_1$, respectively?`,
    String.raw`某检验的拒绝域为 $R$。在原假设下，拒绝概率最大为 $0.04$。在某个特定备择参数 $\theta_1$ 处，拒绝概率为 $0.82$。检验的大小和在 $\theta_1$ 处犯第二类错误的概率依次是多少？`,
    [
      [String.raw`$(0.04,0.82)$`, String.raw`$(0.04,0.82)$`],
      [String.raw`$(0.96,0.18)$`, String.raw`$(0.96,0.18)$`],
      [String.raw`$(0.18,0.04)$`, String.raw`$(0.18,0.04)$`],
      [String.raw`$(0.04,0.18)$`, String.raw`$(0.04,0.18)$`]
    ], 3,
    String.raw`功效函数为 $\beta(\theta)=P_\theta(X\in R)$。在原假设下，误拒绝是第一类错误，故检验的大小为 $\sup_{\theta\in\Theta_0}\beta(\theta)=0.04$。在备择参数处，未拒绝才是第二类错误，故概率为 $1-\beta(\theta_1)=1-0.82=0.18$。`,
    String.raw`The power function is $\beta(\theta)=P_\theta(X\in R)$. Under the null, rejection is a Type I error, so the size is $\sup_{\theta\in\Theta_0}\beta(\theta)=0.04$. At the alternative, failure to reject is a Type II error. Its probability is $1-\beta(\theta_1)=1-0.82=0.18$.`
  ],
  ["2.7", "concept", 1, 0,
    String.raw`Large values of $W$ count against a composite null hypothesis $H_0:\theta\in\Theta_0$. Which expression is the usual conservative upper-tail p-value for an observation $x$?`,
    String.raw`统计量 $W$ 越大，越不利于复合原假设 $H_0:\theta\in\Theta_0$。对观测 $x$，常用的保守上尾 $p$ 值是哪一项？`,
    [
      [String.raw`$\inf_{\theta\in\Theta_0}P_\theta(W(X)\ge W(x))$`, String.raw`$\inf_{\theta\in\Theta_0}P_\theta(W(X)\ge W(x))$`],
      [String.raw`$\sup_{\theta\in\Theta_0}P_\theta(W(X)\ge W(x))$`, String.raw`$\sup_{\theta\in\Theta_0}P_\theta(W(X)\ge W(x))$`],
      [String.raw`$P(\theta\in\Theta_0\mid X=x)$`, String.raw`$P(\theta\in\Theta_0\mid X=x)$`],
      [String.raw`$\sup_{\theta\in\Theta_0}P_\theta(W(X)\le W(x))$`, String.raw`$\sup_{\theta\in\Theta_0}P_\theta(W(X)\le W(x))$`]
    ], 1,
    String.raw`先固定原假设中的一个参数，求统计量至少与观测一样大的概率。再对所有允许的参数取上确界，所得 $p$ 值不小于真实原假设参数对应的尾概率。因此按 $p\le\alpha$ 拒绝时，各原假设参数下的误拒概率都不超过 $\alpha$。原假设的后验概率还要指定先验。`,
    String.raw`For each null parameter, compute the probability of a statistic at least as large as the observed one. The supremum dominates the tail probability for every possible true null parameter. Thus rejecting when $p\le\alpha$ controls the Type I error at $\alpha$ throughout the null. A posterior probability for the null would also require a prior.`
  ],
  ["2.7", "proof", 2, 0,
    String.raw`Let $X_1,\ldots,X_n$ be independent $N(\theta,1)$ observations. Derive the likelihood ratio $\Lambda$ for $H_0:\theta=\theta_0$ against a two-sided alternative. Express $\Lambda<c$ in terms of the sample mean. Invert the test to get a confidence interval of coverage $1-\alpha$.`,
    String.raw`设 $X_1,\ldots,X_n$ 是来自 $N(\theta,1)$ 的独立观测。对 $H_0:\theta=\theta_0$ 和双侧备择，推导似然比 $\Lambda$。用样本均值表示 $\Lambda<c$，再反演检验得到覆盖率为 $1-\alpha$ 的置信区间。`,
    null, null,
    String.raw`展开 $\sum_i(x_i-\theta)^2=\sum_i(x_i-\bar x)^2+n(\bar x-\theta)^2$，交叉项因离差和为零而消失。似然在全域内于 $\bar x$ 取最大值，故 $\Lambda=L(\theta_0)/L(\bar x)=\exp[-n(\bar x-\theta_0)^2/2]$。当 $0<c<1$ 时，拒绝条件等价于 $|\bar x-\theta_0|>\sqrt{-2\ln c/n}$。在原假设下 $\sqrt n(\bar X-\theta_0)\sim N(0,1)$。取标准正态的 $1-\alpha/2$ 分位数 $z$，令 $c=e^{-z^2/2}$。保留全部未拒绝的 $\theta_0$，得到 $[\bar x-z/\sqrt n,\bar x+z/\sqrt n]$。区间漏掉真值等价于误拒绝，概率为 $\alpha$。`,
    String.raw`The residuals sum to zero, so $\sum_i(x_i-\theta)^2=\sum_i(x_i-\bar x)^2+n(\bar x-\theta)^2$. The unrestricted likelihood peaks at $\bar x$, giving $\Lambda=L(\theta_0)/L(\bar x)=\exp[-n(\bar x-\theta_0)^2/2]$. For $0<c<1$, rejection means $|\bar x-\theta_0|>\sqrt{-2\ln c/n}$. Under the null, $\sqrt n(\bar X-\theta_0)\sim N(0,1)$. Let $z$ be its $1-\alpha/2$ quantile and set $c=e^{-z^2/2}$. The unrejected values of $\theta_0$ form $[\bar x-z/\sqrt n,\bar x+z/\sqrt n]$. This random interval misses the true parameter exactly when the true null is rejected, with probability $\alpha$.`
  ],
  ["2.7", "proof", 2, 9,
    String.raw`Let $X_1,\ldots,X_n$ be a random sample from a shifted exponential population with density $p(x\mid\theta)=e^{-(x-\theta)}$ for $x\ge\theta$ and zero otherwise, where $\theta\in\mathbb R$. For fixed $\theta_0$, test $H_0:\theta\le\theta_0$ against $H_1:\theta>\theta_0$. Compute the likelihood ratio test statistic $\Lambda(x_1,\ldots,x_n)$.`,
    String.raw`设 $X_1,\ldots,X_n$ 是从平移指数分布独立抽取的样本，其密度在 $x\ge\theta$ 时为 $p(x\mid\theta)=e^{-(x-\theta)}$，其余处为零，参数 $\theta\in\mathbb R$。给定常数 $\theta_0$，检验 $H_0:\theta\le\theta_0$ 对 $H_1:\theta>\theta_0$。求似然比检验统计量 $\Lambda(x_1,\ldots,x_n)$。`,
    null, null,
    String.raw`所有观测都要满足 $x_i\ge\theta$，因此令 $m=\min_i x_i$，联合似然为 $L(\theta)=\exp(-\sum_i x_i+n\theta)\mathbf 1_{\{\theta\le m\}}$。在非零区间内对数似然的斜率为 $n>0$，全域最大点是 $m$。在原假设下还要满足 $\theta\le\theta_0$，最大点变为 $\min(m,\theta_0)$。两者相除，样本和抵消，得到 $$\Lambda=\frac{L(\min(m,\theta_0))}{L(m)}=\begin{cases}1,&m\le\theta_0,\\e^{-n(m-\theta_0)},&m>\theta_0.\end{cases}$$只有样本最小值超过 $\theta_0$ 时，约束才会降低最大似然。`,
    String.raw`Every observation must satisfy $x_i\ge\theta$. With $m=\min_i x_i$, the likelihood is $L(\theta)=\exp(-\sum_i x_i+n\theta)\mathbf 1_{\{\theta\le m\}}$. On its positive range the log likelihood has slope $n>0$, so its unrestricted maximum occurs at $m$. Under the null the right endpoint becomes $\min(m,\theta_0)$. The sample sum cancels in the ratio, leaving $$\Lambda=\frac{L(\min(m,\theta_0))}{L(m)}=\begin{cases}1,&m\le\theta_0,\\e^{-n(m-\theta_0)},&m>\theta_0.\end{cases}$$The restriction lowers the maximum likelihood only when the sample minimum exceeds $\theta_0$.`
  ],
  ["2.7", "calc", 1, 0,
    String.raw`An independent sample of $16$ observations from a normal population with unknown variance has $\bar x=10$ and sample standard deviation $s=4$ computed with divisor $15$ for the variance. Given $t_{15,0.975}=2.131$ and $z_{0.975}=1.960$, find the usual exact two-sided $95\%$ confidence interval for the mean.`,
    String.raw`从方差未知的正态总体中独立抽取 $16$ 个观测，得 $\bar x=10$，样本标准差 $s=4$，其中样本方差的分母是 $15$。给定 $t_{15,0.975}=2.131$、$z_{0.975}=1.960$，求总体均值常用的精确双侧 $95\%$ 置信区间。`,
    [
      [String.raw`$[8.040,11.960]$`, String.raw`$[8.040,11.960]$`],
      [String.raw`$[9.467,10.533]$`, String.raw`$[9.467,10.533]$`],
      [String.raw`$[7.869,12.131]$`, String.raw`$[7.869,12.131]$`],
      [String.raw`$[1.476,18.524]$`, String.raw`$[1.476,18.524]$`]
    ], 2,
    String.raw`正态总体方差未知，$\sqrt n(\bar X-\mu)/S$ 服从自由度为 $n-1=15$ 的 $t$ 分布。均值的标准误估计为 $4/\sqrt{16}=1$，两端各留 $0.025$ 的概率，故区间为 $10\pm 2.131\times1$，即 $[7.869,12.131]$。重复抽样时按此法构造的区间有 $95\%$ 的概率覆盖固定真值。`,
    String.raw`With an unknown normal variance, $\sqrt n(\bar X-\mu)/S$ follows a $t$ distribution with $n-1=15$ degrees of freedom. The estimated standard error is $4/\sqrt{16}=1$. Leaving $0.025$ in each tail gives $10\pm2.131\times1$, or $[7.869,12.131]$. Over repeated samples the resulting random interval covers the fixed mean with probability $0.95$.`
  ],

  // 2.8
  ["2.8", "calc", 1, 0,
    String.raw`Two independent fair bits $X,Y$ are observed. Set $Z=X+Y$ using ordinary addition. In bits, what are the information content of $Z=0$ and the entropy $H(Z)$, in that order?`,
    String.raw`观察两个相互独立且取 $0,1$ 等可能的比特 $X,Y$。按普通加法令 $Z=X+Y$。以比特为单位，事件 $Z=0$ 的信息量和熵 $H(Z)$ 依次是多少？`,
    [
      [String.raw`$(2,1.5)$`, String.raw`$(2,1.5)$`],
      [String.raw`$(1.5,2)$`, String.raw`$(1.5,2)$`],
      [String.raw`$(2,2)$`, String.raw`$(2,2)$`],
      [String.raw`$(1,\log_2 3)$`, String.raw`$(1,\log_2 3)$`]
    ], 0,
    String.raw`四个等可能的有序对给出 $Z=0,1,2$ 各自对应的概率 $1/4,1/2,1/4$。观察到 $0$ 的信息量为 $-\log_2(1/4)=2$。熵为信息量的加权平均，即 $H(Z)=2/4+1/2+2/4=1.5$。只有三个结果等可能时，熵才达到 $\log_2 3$。`,
    String.raw`The four equally likely ordered pairs give probabilities $1/4,1/2,1/4$ for $0,1,2$. Observing zero carries $-\log_2(1/4)=2$ bits. Entropy averages the three information contents, giving $H(Z)=2/4+1/2+2/4=1.5$ bits. A uniform distribution on the three values would have entropy $\log_2 3$.`
  ],
  ["2.8", "calc", 2, 0,
    String.raw`$X$ is a fair bit. An independent fair coin decides whether $Y$ reveals $X$ or displays an erasure symbol $*$. Find $(H(X\mid Y), I(X;Y),H(X,Y))$ in bits.`,
    String.raw`$X$ 等可能取 $0,1$。另掷一枚独立的公平硬币，决定 $Y$ 显示 $X$ 的值还是显示擦除符号 $*$。以比特为单位，求 $(H(X\mid Y), I(X;Y),H(X,Y))$。`,
    [
      [String.raw`$(0,1,1.5)$`, String.raw`$(0,1,1.5)$`],
      [String.raw`$(0.5,1,1.5)$`, String.raw`$(0.5,1,1.5)$`],
      [String.raw`$(1,0,2)$`, String.raw`$(1,0,2)$`],
      [String.raw`$(0.5,0.5,2)$`, String.raw`$(0.5,0.5,2)$`]
    ], 3,
    String.raw`看到数字就确定了 $X$，看到 $*$ 则还剩一比特不确定性。平均后 $H(X\mid Y)=0.5$。所以 $I(X;Y)=H(X)-H(X\mid Y)=1-0.5=0.5$。反过来，给定 $X$ 时显示或擦除仍等可能，故 $H(X,Y)=H(X)+H(Y\mid X)=1+1=2$。由联合熵的两种分解可得 $I(X;Y)=H(X)+H(Y)-H(X,Y)=I(Y;X)$。若总能看到原比特，$I(X;X)=H(X)=1$。`,
    String.raw`A revealed digit determines $X$, while an erasure leaves one bit of uncertainty. Their average gives $H(X\mid Y)=0.5$. Thus $I(X;Y)=H(X)-H(X\mid Y)=1-0.5=0.5$. Given $X$, the two distinct outcomes of revealing and erasing are equally likely, so $H(X,Y)=H(X)+H(Y\mid X)=1+1=2$. The two ways to expand joint entropy give $I(X;Y)=H(X)+H(Y)-H(X,Y)=I(Y;X)$. With no erasures, $I(X;X)=H(X)=1$.`
  ],
  ["2.8", "concept", 1, 0,
    String.raw`A target distribution $p$ puts all its mass on class $y$. A classifier assigns $q(y)=1/4$. With base-two logarithms, which statement about cross-entropy and relative entropy is correct?`,
    String.raw`目标分布 $p$ 将全部概率放在类别 $y$ 上，分类器预测 $q(y)=1/4$。以 $2$ 为对数底，关于交叉熵和相对熵，哪项正确？`,
    [
      [String.raw`$H(p,q)=0$ and $D(p\Vert q)=2$.`, String.raw`$H(p,q)=0$，$D(p\Vert q)=2$。`],
      [String.raw`$H(p,q)=D(p\Vert q)=2$`, String.raw`$H(p,q)=D(p\Vert q)=2$`],
      [String.raw`$H(p,q)=2$ and $D(p\Vert q)=0$.`, String.raw`$H(p,q)=2$，$D(p\Vert q)=0$。`],
      [String.raw`$H(p,q)=D(q\Vert p)=2$`, String.raw`$H(p,q)=D(q\Vert p)=2$`]
    ], 1,
    String.raw`目标确定，故 $H(p)=0$。交叉熵只剩真实类别一项 $-\log_2 q(y)=2$，即单个样本的负对数似然。展开对数比得 $D(p\Vert q)=H(p,q)-H(p)=2$。调换方向时，$q$ 在其他类别上共计有 $3/4$ 的质量，而 $p$ 在这些类别上为零，故 $D(q\Vert p)=+\infty$。`,
    String.raw`The target is deterministic, so $H(p)=0$. Cross-entropy reduces to the single negative log likelihood $-\log_2 q(y)=2$. Splitting the log ratio gives $D(p\Vert q)=H(p,q)-H(p)=2$. In the reverse direction, $q$ assigns total mass $3/4$ to classes with zero target probability, making $D(q\Vert p)=+\infty$.`
  ],
  ["2.8", "proof", 2, 0,
    String.raw`For probability mass functions $p,q$ on a finite set, prove $D(p\Vert q)\ge0$ with equality exactly when $p=q$. Use this to show that mutual information is nonnegative and vanishes exactly under independence. You may use $-\ln u\ge1-u$ for $u>0$.`,
    String.raw`设 $p,q$ 为有限集上的两个概率质量函数。证明 $D(p\Vert q)\ge0$，且等号成立当且仅当 $p=q$。据此证明互信息非负，并且恰在独立时为零。可用 $u>0$ 时的 $-\ln u\ge1-u$。`,
    null, null,
    String.raw`令 $S=\{x:p(x)>0\}$。若 $q$ 在 $S$ 内某点为零，相对熵为正无穷。否则对每个 $x\in S$ 取 $u=q(x)/p(x)$，乘以 $p(x)$ 再求和，得 $$(\ln2)D(p\Vert q)\ge\sum_{x\in S}(p(x)-q(x))=1-\sum_{x\in S}q(x)\ge0.$$等号要求 $S$ 内每处 $u=1$，此时 $q$ 在 $S$ 外也没有剩余质量。反之 $p=q$ 时各项为零。因 $I(X;Y)=D(p_{XY}\Vert p_Xp_Y)$，立得 $I\ge0$，且恰在 $p_{XY}=p_Xp_Y$，即独立时为零。`,
    String.raw`Let $S=\{x:p(x)>0\}$. If $q$ vanishes anywhere on $S$, the divergence is infinite. Otherwise apply the inequality to $u=q(x)/p(x)$ and weight by $p(x)$ to obtain $$(\ln2)D(p\Vert q)\ge\sum_{x\in S}(p(x)-q(x))=1-\sum_{x\in S}q(x)\ge0.$$Equality requires $u=1$ throughout $S$, leaving zero mass for $q$ outside $S$. Conversely, $p=q$ makes every term zero. Since $I(X;Y)=D(p_{XY}\Vert p_Xp_Y)$, it is nonnegative and vanishes precisely when $p_{XY}=p_Xp_Y$, the definition of independence.`
  ],
  ["2.8", "proof", 2, 10,
    String.raw`For discrete variables, define $$I(X;Y\mid Z)=H(X\mid Z)-H(X\mid Y,Z)=\mathbb E_p\log_2\frac{p(X,Y\mid Z)}{p(X\mid Z)p(Y\mid Z)}.$$ For joint mass functions $p(x,y),q(x,y)$ let $$D(p_{Y\mid X}\Vert q_{Y\mid X}\mid p_X)=\sum_x p(x)\sum_y p(y\mid x)\log_2\frac{p(y\mid x)}{q(y\mid x)}.$$ Write $X_{1:n}=(X_1,\ldots,X_n)$ and $X_{<i}=(X_1,\ldots,X_{i-1})$, empty at $i=1$. Assuming finite quantities, prove all three chain rules. (i) $H(X_{1:n})=\sum_{i=1}^n H(X_i\mid X_{<i})$. (ii) $I(X_{1:n};Y)=\sum_{i=1}^n I(X_i;Y\mid X_{<i})$. (iii) $D(p_{XY}\Vert q_{XY})=D(p_X\Vert q_X)+D(p_{Y\mid X}\Vert q_{Y\mid X}\mid p_X)$.`,
    String.raw`对离散随机变量，定义条件互信息 $$I(X;Y\mid Z)=H(X\mid Z)-H(X\mid Y,Z)=\mathbb E_p\log_2\frac{p(X,Y\mid Z)}{p(X\mid Z)p(Y\mid Z)}.$$ 对联合概率质量函数 $p(x,y),q(x,y)$，定义条件相对熵 $$D(p_{Y\mid X}\Vert q_{Y\mid X}\mid p_X)=\sum_x p(x)\sum_y p(y\mid x)\log_2\frac{p(y\mid x)}{q(y\mid x)}.$$ 记 $X_{1:n}=(X_1,\ldots,X_n)$、$X_{<i}=(X_1,\ldots,X_{i-1})$，当 $i=1$ 时无附加条件。假设各量有限，证明以下三条链式法则。（1）$H(X_{1:n})=\sum_{i=1}^n H(X_i\mid X_{<i})$。（2）$I(X_{1:n};Y)=\sum_{i=1}^n I(X_i;Y\mid X_{<i})$。（3）$D(p_{XY}\Vert q_{XY})=D(p_X\Vert q_X)+D(p_{Y\mid X}\Vert q_{Y\mid X}\mid p_X)$。`,
    null, null,
    String.raw`（1）反复使用乘法公式得 $p(x_{1:n})=\prod_i p(x_i\mid x_{<i})$。取负对数后再取期望，得到 $H(X_{1:n})=-\sum_i\mathbb E\log_2 p(X_i\mid X_{<i})$。第 $i$ 项把后续变量求和消去后只保留前 $i$ 个变量，恰为 $H(X_i\mid X_{<i})$。（2）固定 $Y=y$，对条件分布用第一式，再按 $p(y)$ 加权，得到 $H(X_{1:n}\mid Y)=\sum_i H(X_i\mid X_{<i},Y)$。用第一式减去该式，左侧为 $I(X_{1:n};Y)$，右侧每项为 $H(X_i\mid X_{<i})-H(X_i\mid X_{<i},Y)=I(X_i;Y\mid X_{<i})$。（3）在 $p(x,y)>0$ 处，$$\log_2\frac{p(x,y)}{q(x,y)}=\log_2\frac{p(x)}{q(x)}+\log_2\frac{p(y\mid x)}{q(y\mid x)}.$$按 $p(x,y)$ 取期望，左侧是联合相对熵。右侧第一项对 $y$ 求和后权重为 $p(x)$，得到边缘相对熵。第二项将权重拆为 $p(x)p(y\mid x)$，先对 $y$ 再对 $x$ 求和，正好得到题给的条件相对熵。`,
    String.raw`(i) Repeated conditioning gives $p(x_{1:n})=\prod_i p(x_i\mid x_{<i})$. Taking negative logs and expectations gives $H(X_{1:n})=-\sum_i\mathbb E\log_2 p(X_i\mid X_{<i})$. In term $i$ the later variables sum out, leaving the expectation under the first $i$ variables, exactly $H(X_i\mid X_{<i})$. (ii) Apply (i) at each fixed $Y=y$ and average over $p(y)$ to obtain $H(X_{1:n}\mid Y)=\sum_i H(X_i\mid X_{<i},Y)$. Subtract this from (i). The left side becomes $I(X_{1:n};Y)$ and each summand becomes $H(X_i\mid X_{<i})-H(X_i\mid X_{<i},Y)=I(X_i;Y\mid X_{<i})$. (iii) Wherever $p(x,y)>0$, factor both joint masses to obtain $$\log_2\frac{p(x,y)}{q(x,y)}=\log_2\frac{p(x)}{q(x)}+\log_2\frac{p(y\mid x)}{q(y\mid x)}.$$ Take expectations under $p(x,y)$. The left side gives the joint divergence. In the first term, summing over $y$ leaves $p(x)$ and hence the marginal divergence. In the second, write $p(x,y)=p(x)p(y\mid x)$ and sum over $y$ first, then over $x$. This gives the stated conditional divergence.`
  ],

  // 2.9
  ["2.9", "proof", 1, 0,
    String.raw`Starting from $U\ge t\mathbf 1_{\{U\ge t\}}$ for $U\ge0$ and $t>0$, derive Markov's and Chebyshev's inequalities. Use them to prove the weak law of large numbers for independent, identically distributed observations with mean $\mu$ and finite variance $\sigma^2$.`,
    String.raw`对 $U\ge0$、$t>0$，从 $U\ge t\mathbf 1_{\{U\ge t\}}$ 出发，推导马尔可夫不等式和切比雪夫不等式。再证明均值为 $\mu$、方差 $\sigma^2$ 有限的独立同分布样本满足弱大数定律。`,
    null, null,
    String.raw`两边取期望，得 $\mathbb EU\ge tP(U\ge t)$，再除以 $t$ 得马尔可夫不等式。取 $U=(X-\mu)^2$、阈值为 $d^2$，则对任意 $d>0$，$P(|X-\mu|\ge d)\le\sigma^2/d^2$，即切比雪夫不等式。样本均值的期望是 $\mu$，由独立性，方差为 $n\sigma^2/n^2=\sigma^2/n$。因此 $P(|\bar X_n-\mu|\ge d)\le\sigma^2/(nd^2)\to0$，即依概率收敛。`,
    String.raw`Take expectations to obtain $\mathbb EU\ge tP(U\ge t)$ and divide by $t$ for Markov's inequality. Apply it to $U=(X-\mu)^2$ with threshold $d^2$ to get Chebyshev's bound $P(|X-\mu|\ge d)\le\sigma^2/d^2$ for each $d>0$. The sample mean has expectation $\mu$ and, by independence, variance $n\sigma^2/n^2=\sigma^2/n$. Hence $P(|\bar X_n-\mu|\ge d)\le\sigma^2/(nd^2)\to0$, exactly convergence in probability.`
  ],
  ["2.9", "concept", 1, 0,
    String.raw`Let $X_i$ be independent and identically distributed with $\mathbb E|X_1|<\infty$ and mean $\mu$. Which statement expresses the strong law of large numbers?`,
    String.raw`设 $X_i$ 独立同分布，满足 $\mathbb E|X_1|<\infty$，均值为 $\mu$。下列哪一项表达强大数定律？`,
    [
      [String.raw`$P(\bar X_n=\mu)\to1$`, String.raw`$P(\bar X_n=\mu)\to1$`],
      [String.raw`$\sqrt n(\bar X_n-\mu)\to0$ almost surely.`, String.raw`$\sqrt n(\bar X_n-\mu)$ 几乎必然收敛到 $0$。`],
      [String.raw`$P(\lim_{n\to\infty}\bar X_n=\mu)=1$`, String.raw`$P(\lim_{n\to\infty}\bar X_n=\mu)=1$`],
      [String.raw`For every sample path, $\bar X_n$ eventually equals $\mu$.`, String.raw`对每一条样本路径，$\bar X_n$ 最终都恒等于 $\mu$。`]
    ], 2,
    String.raw`强大数定律对整条无限样本序列作断言。除去概率为零的一组路径后，样本均值的极限等于 $\mu$。它不要求在有限步后恰好等于 $\mu$，也不保证乘上 $\sqrt n$ 后偏差仍趋于零。若总体为标准正态，$\sqrt n\bar X_n$ 对每个 $n$ 都服从标准正态分布。`,
    String.raw`The strong law concerns an entire infinite sample path. Except on a set of paths of probability zero, the sample mean tends to $\mu$. It need never equal $\mu$ at a finite step. Scaling the error by $\sqrt n$ can preserve fluctuations. For standard normal data, $\sqrt n\bar X_n$ is standard normal for every $n$.`
  ],
  ["2.9", "calc", 1, 0,
    String.raw`In $400$ independent Bernoulli trials with success probability $0.5$, let $\bar X$ be the fraction of successes. Using the central limit theorem without continuity correction and $\Phi(2)=0.97725$, approximate $P(|\bar X-0.5|\ge0.05)$.`,
    String.raw`进行 $400$ 次独立的伯努利试验，每次成功概率为 $0.5$，成功比例记为 $\bar X$。已知 $\Phi(2)=0.97725$，用中心极限定理估计 $P(|\bar X-0.5|\ge0.05)$，不作连续性校正。`,
    [
      [String.raw`$0.0455$`, String.raw`$0.0455$`],
      [String.raw`$0.02275$`, String.raw`$0.02275$`],
      [String.raw`$0.9545$`, String.raw`$0.9545$`],
      [String.raw`$0.3173$`, String.raw`$0.3173$`]
    ], 0,
    String.raw`单次方差为 $0.5(1-0.5)=0.25$，故比例的标准差为 $\sqrt{0.25/400}=0.025$。标准化后偏差阈值为 $0.05/0.025=2$。用标准正态的两侧尾概率近似，得 $2[1-\Phi(2)]=0.0455$。这是大样本近似，不能当作严格上界。`,
    String.raw`The variance of one trial is $0.5(1-0.5)=0.25$, so the proportion has standard deviation $\sqrt{0.25/400}=0.025$. The standardized threshold is $0.05/0.025=2$. Adding both normal tails gives $2[1-\Phi(2)]=0.0455$. This is a large-sample approximation and need not be an upper bound.`
  ],
  ["2.9", "proof", 2, 0,
    String.raw`Let $S=\sum_i X_i$ for independent Bernoulli variables with success probabilities $p_i$ and $\mu=\sum_i p_i>0$. Use exponential Markov bounds and $1+u\le e^u$ to prove $P(S\ge t)\le e^{-\mu}(e\mu/t)^t$ for $t>\mu$. Which event does the same bound control for $0<t<\mu$?`,
    String.raw`设 $S=\sum_i X_i$，各 $X_i$ 为独立伯努利变量，成功概率为 $p_i$，且 $\mu=\sum_i p_i>0$。对指数函数用马尔可夫不等式，并用 $1+u\le e^u$ 证明当 $t>\mu$ 时，$P(S\ge t)\le e^{-\mu}(e\mu/t)^t$。当 $0<t<\mu$ 时，同一上界控制什么事件？`,
    null, null,
    String.raw`独立性给出 $\mathbb E e^{\lambda S}=\prod_i[1+p_i(e^\lambda-1)]\le e^{\mu(e^\lambda-1)}$。若 $\lambda>0$，对 $e^{\lambda S}$ 用马尔可夫不等式，得 $P(S\ge t)\le\exp[-\lambda t+\mu(e^\lambda-1)]$。指数的一阶导为 $-t+\mu e^\lambda$，二阶导为 $\mu e^\lambda>0$，故在 $\lambda=\ln(t/\mu)$ 处最小。$t>\mu$ 时最小点为正，代入得 $\exp[-t\ln(t/\mu)+t-\mu]=e^{-\mu}(e\mu/t)^t$。$0<t<\mu$ 时最小点为负，事件 $e^{\lambda S}\ge e^{\lambda t}$ 对应 $S\le t$，故得到同式的下尾界。`,
    String.raw`Independence gives $\mathbb E e^{\lambda S}=\prod_i[1+p_i(e^\lambda-1)]\le e^{\mu(e^\lambda-1)}$. For $\lambda>0$, Markov's inequality on $e^{\lambda S}$ gives $P(S\ge t)\le\exp[-\lambda t+\mu(e^\lambda-1)]$. The exponent has derivative $-t+\mu e^\lambda$ and positive second derivative $\mu e^\lambda$, so it is minimized at $\lambda=\ln(t/\mu)$. For $t>\mu$ this is positive and yields $\exp[-t\ln(t/\mu)+t-\mu]=e^{-\mu}(e\mu/t)^t$. For $0<t<\mu$ the minimizer is negative, so $e^{\lambda S}\ge e^{\lambda t}$ means $S\le t$. The same expression then bounds the lower tail.`
  ],
  ["2.9", "calc", 2, 0,
    String.raw`Independent centered variables $U,V$ satisfy $\mathbb E e^{\lambda U}\le e^{2\lambda^2/2}$ and $\mathbb E e^{\lambda V}\le e^{6\lambda^2/2}$ for every real $\lambda$. Which two-sided bound for $P(|U+V|\ge8)$ results from multiplying the bounds, optimizing each tail and adding?`,
    String.raw`相互独立的零均值变量 $U,V$ 对一切实数 $\lambda$ 满足 $\mathbb E e^{\lambda U}\le e^{2\lambda^2/2}$ 和 $\mathbb E e^{\lambda V}\le e^{6\lambda^2/2}$。将两个界相乘、分别优化两侧尾界再相加，所得 $P(|U+V|\ge8)$ 的双侧上界是哪一个？`,
    [
      [String.raw`$e^{-4}$`, String.raw`$e^{-4}$`],
      [String.raw`$2e^{-4}$`, String.raw`$2e^{-4}$`],
      [String.raw`$2e^{-8}$`, String.raw`$2e^{-8}$`],
      [String.raw`$2e^{-2}$`, String.raw`$2e^{-2}$`]
    ], 1,
    String.raw`独立性使矩母函数相乘，次高斯参数相加得到 $v=2+6=8$。上尾界为 $\exp(-8\lambda+4\lambda^2)$，其指数在 $-8+8\lambda=0$，即 $\lambda=1$ 时最小，值为 $-4$。对 $-(U+V)$ 同样得到 $e^{-4}$，两边相加得 $2e^{-4}$。`,
    String.raw`Independence multiplies the moment generating functions, so the sub-Gaussian parameter is $v=2+6=8$. The upper-tail bound is $\exp(-8\lambda+4\lambda^2)$. Its exponent is minimized at $-8+8\lambda=0$, giving $\lambda=1$ and exponent $-4$. Applying the same calculation to $-(U+V)$ and adding gives $2e^{-4}$.`
  ],

  // 2.10
  ["2.10", "concept", 1, 0,
    String.raw`Suppose $X_i$ are independent, $a_i\le X_i\le b_i$ almost surely, $S=\sum_i X_i$, and $V=\sum_i(b_i-a_i)^2>0$. For $t>0$, which is Hoeffding's standard two-sided inequality for this sum?`,
    String.raw`设 $X_i$ 相互独立，几乎必然有 $a_i\le X_i\le b_i$，记 $S=\sum_i X_i$ 及 $V=\sum_i(b_i-a_i)^2>0$。对 $t>0$，下列哪项是这个和的标准双侧霍夫丁不等式？`,
    [
      [String.raw`$P(|S-\mathbb E S|\ge t)\le e^{-2t^2/V}$`, String.raw`$P(|S-\mathbb E S|\ge t)\le e^{-2t^2/V}$`],
      [String.raw`$P(|S|\ge t)\le 2e^{-2t^2/V}$`, String.raw`$P(|S|\ge t)\le 2e^{-2t^2/V}$`],
      [String.raw`$P(|S-\mathbb E S|\ge t)\le 2e^{-2t^2/\sqrt V}$`, String.raw`$P(|S-\mathbb E S|\ge t)\le 2e^{-2t^2/\sqrt V}$`],
      [String.raw`$P(|S-\mathbb E S|\ge t)\le 2e^{-2t^2/V}$`, String.raw`$P(|S-\mathbb E S|\ge t)\le 2e^{-2t^2/V}$`]
    ], 3,
    String.raw`上尾界为 $P(S-\mathbb E S\ge t)\le e^{-2t^2/V}$。将每项取负，区间变成 $[-b_i,-a_i]$，宽度不变，故下尾同界。两端相加得 $2e^{-2t^2/V}$。这里可以不同分布，也不要求原变量均值为零。`,
    String.raw`The upper-tail inequality gives $P(S-\mathbb E S\ge t)\le e^{-2t^2/V}$. Negating each variable changes the interval to $[-b_i,-a_i]$ with the same width, so the lower tail has the same bound. Adding them gives $2e^{-2t^2/V}$. Identical distributions and zero means are unnecessary.`
  ],
  ["2.10", "proof", 2, 0,
    String.raw`Let $X\in[a,b]$ almost surely, $h(\lambda)=\ln\mathbb E e^{\lambda X}$ and $\mathbb E_\lambda g(X)=\mathbb E[g(X)e^{\lambda X}]/\mathbb E e^{\lambda X}$. Use the midpoint of $[a,b]$ to prove $h''(\lambda)\le(b-a)^2/4$. Deduce the centered log moment bound for $\lambda>0$, then derive Hoeffding's upper tail for independent $X_i\in[a_i,b_i]$ with $V=\sum_i(b_i-a_i)^2>0$.`,
    String.raw`设 $X$ 几乎必然落在 $[a,b]$ 内，记 $h(\lambda)=\ln\mathbb E e^{\lambda X}$、$\mathbb E_\lambda g(X)=\mathbb E[g(X)e^{\lambda X}]/\mathbb E e^{\lambda X}$。利用区间中点证明 $h''(\lambda)\le(b-a)^2/4$。据此求 $\lambda>0$ 时中心化变量的对数矩母函数上界，再对独立的 $X_i\in[a_i,b_i]$ 推出霍夫丁上尾界，其中 $V=\sum_i(b_i-a_i)^2>0$。`,
    null, null,
    String.raw`因 $X$ 有界，可在期望内求导。先得 $h'=\mathbb E_\lambda X$，再用商法则得 $h''=\mathbb E_\lambda X^2-(\mathbb E_\lambda X)^2$。取 $c=(a+b)/2$，方差等于 $\mathbb E_\lambda(X-c)^2-(\mathbb E_\lambda X-c)^2\le(b-a)^2/4$。由 $h(0)=0$、$h'(0)=\mathbb E X$，积分两次得 $$\ln\mathbb E e^{\lambda(X-\mathbb E X)}=\int_0^\lambda(\lambda-u)h''(u)\,du\le\lambda^2(b-a)^2/8.$$令 $S=\sum_i X_i$。对 $e^{\lambda(S-\mathbb E S)}$ 使用马尔可夫不等式，并由独立性将期望拆成乘积，得 $P(S-\mathbb E S\ge t)\le e^{-\lambda t+\lambda^2 V/8}$。对 $t>0$，指数在 $-t+\lambda V/4=0$ 时最小，代入 $\lambda=4t/V$ 即得 $e^{-2t^2/V}$。`,
    String.raw`Boundedness permits differentiation under the expectation. First $h'=\mathbb E_\lambda X$, then the quotient rule gives $h''=\mathbb E_\lambda X^2-(\mathbb E_\lambda X)^2$. With $c=(a+b)/2$, this variance equals $\mathbb E_\lambda(X-c)^2-(\mathbb E_\lambda X-c)^2\le(b-a)^2/4$. Since $h(0)=0$ and $h'(0)=\mathbb E X$, integrating twice gives $$\ln\mathbb E e^{\lambda(X-\mathbb E X)}=\int_0^\lambda(\lambda-u)h''(u)\,du\le\lambda^2(b-a)^2/8.$$ Set $S=\sum_i X_i$. Apply Markov's inequality to $e^{\lambda(S-\mathbb E S)}$ and factor the expectation by independence to obtain $P(S-\mathbb E S\ge t)\le e^{-\lambda t+\lambda^2 V/8}$. For $t>0$ the exponent is minimized when $-t+\lambda V/4=0$. Substituting $\lambda=4t/V$ yields $e^{-2t^2/V}$.`
  ],
  ["2.10", "calc", 1, 0,
    String.raw`Independent variables $X_1,X_2,X_3$ are each equally likely to be $1$ or $-1$. What bound does one-sided Hoeffding give for $P(2X_1-X_2+2X_3\ge3)$ using the full range of each term?`,
    String.raw`独立随机变量 $X_1,X_2,X_3$ 各自等可能取 $1$ 或 $-1$。使用各项的完整取值范围，用单侧霍夫丁不等式估计 $P(2X_1-X_2+2X_3\ge3)$，得到的上界是多少？`,
    [
      [String.raw`$e^{-2}$`, String.raw`$e^{-2}$`],
      [String.raw`$e^{-1}$`, String.raw`$e^{-1}$`],
      [String.raw`$e^{-1/2}$`, String.raw`$e^{-1/2}$`],
      [String.raw`$2e^{-1/2}$`, String.raw`$2e^{-1/2}$`]
    ], 2,
    String.raw`每项均值为零。对权重 $w_i$，区间 $[-|w_i|,|w_i|]$ 的宽度为 $2|w_i|$。故 $V=4^2+2^2+4^2=36$。只求上尾，直接代入得到 $\exp[-2(3)^2/36]=e^{-1/2}$。`,
    String.raw`Each term has mean zero. The interval for weight $w_i$ is $[-|w_i|,|w_i|]$ with width $2|w_i|$. Hence $V=4^2+2^2+4^2=36$. Only the upper tail is needed, giving $\exp[-2(3)^2/36]=e^{-1/2}$.`
  ],
  ["2.10", "proof", 2, 11,
    String.raw`A randomized algorithm answers a binary question correctly with probability $1/2+\delta$, where $0<\delta\le1/2$. Run it independently $N$ times and return the majority vote. Use Hoeffding's inequality to prove that for any $\varepsilon\in(0,1)$, the success probability is at least $1-\varepsilon$ whenever $$N\ge\frac{1}{2\delta^2}\ln\frac1\varepsilon.$$`,
    String.raw`某随机算法对一个二选一问题的单次正确率是 $1/2+\delta$，其中 $0<\delta\le1/2$。独立运行 $N$ 次并取多数票作为最终结果。用霍夫丁不等式证明，对任意 $\varepsilon\in(0,1)$，若 $$N\ge\frac{1}{2\delta^2}\ln\frac1\varepsilon,$$ 则最终结果正确的概率至少为 $1-\varepsilon$。`,
    null, null,
    String.raw`令 $Z_i$ 为第 $i$ 次答错的指示变量。错票数 $S=\sum_i Z_i$ 的期望为 $N(1/2-\delta)$。将平票也计作可能失败，则失败必有 $S\ge N/2$，等价的偏差条件为 $S-\mathbb E S\ge N\delta$。各项独立且在 $[0,1]$ 内，宽度平方和为 $N$。上尾界给出 $$P(S\ge N/2)\le e^{-2(N\delta)^2/N}=e^{-2N\delta^2}.$$要求该值至多为 $\varepsilon$，取对数得 $2N\delta^2\ge\ln(1/\varepsilon)$，即题设条件。取补得到成功率至少为 $1-\varepsilon$。`,
    String.raw`Let $Z_i$ indicate an incorrect answer. The number of wrong votes $S=\sum_i Z_i$ has mean $N(1/2-\delta)$. Even counting ties as possible failures, failure requires $S\ge N/2$, or $S-\mathbb E S\ge N\delta$. The independent indicators lie in $[0,1]$, so the sum of squared widths is $N$. The upper-tail bound yields $$P(S\ge N/2)\le e^{-2(N\delta)^2/N}=e^{-2N\delta^2}.$$ This is at most $\varepsilon$ if $2N\delta^2\ge\ln(1/\varepsilon)$, which is the stated condition. The complementary success probability is at least $1-\varepsilon$.`
  ],
  ["2.10", "calc", 2, 0,
    String.raw`Five fixed classifiers are evaluated on the same $n$ independent and identically distributed examples. Each observation has loss $0$ or $1$. Using one-sided Hoeffding and a union bound, what is the smallest integer $n$ the bound requires to make the probability that any empirical error underestimates its true error by at least $0.1$ no more than $0.05$?`,
    String.raw`预先给定五个分类器，在同一批 $n$ 个独立同分布的样本上评估，每个样本的损失为 $0$ 或 $1$。要使至少一个分类器的经验错误率比真实错误率低 $0.1$ 或更多的概率不超过 $0.05$，使用单侧霍夫丁不等式与并集上界，所得条件要求的最小整数 $n$ 是多少？`,
    [
      [String.raw`$231$`, String.raw`$231$`],
      [String.raw`$150$`, String.raw`$150$`],
      [String.raw`$265$`, String.raw`$265$`],
      [String.raw`$300$`, String.raw`$300$`]
    ], 0,
    String.raw`对固定分类器，均值低估 $0.1$ 对应总和向下偏离 $0.1n$。下尾界为 $e^{-2n(0.1)^2}=e^{-0.02n}$。五个模型共用数据也可用并集上界，故只需 $5e^{-0.02n}\le0.05$。解得 $n\ge\ln(100)/0.02\approx230.26$，向上取整为 $231$。若同时控制高估和低估才需要额外乘 $2$。`,
    String.raw`For a fixed classifier, underestimation by $0.1$ means a downward deviation of $0.1n$ in the sum. The lower-tail bound is $e^{-2n(0.1)^2}=e^{-0.02n}$. A union bound applies to the five classifiers even with shared data, so require $5e^{-0.02n}\le0.05$. Solving gives $n\ge\ln(100)/0.02\approx230.26$, hence $231$ after rounding up. An extra factor of two would cover both tails.`
  ],

  // Additional exercises
  ["2.1", "proof", 1, 0,
    String.raw`For any countable sequence of events $A_1,A_2,\ldots$, prove $$P\!\left(\bigcup_{i=1}^{\infty}A_i\right)\le\sum_{i=1}^{\infty}P(A_i).$$ Do not assume independence. Give one example where the inequality is strict.`,
    String.raw`对于任意可列事件序列 $A_1,A_2,\ldots$，证明 $$P\!\left(\bigcup_{i=1}^{\infty}A_i\right)\le\sum_{i=1}^{\infty}P(A_i).$$ 不得假设这些事件相互独立。举一个不等号严格成立的例子。`,
    null, null,
    String.raw`令 $B_1=A_1$，对 $i\ge2$ 令 $B_i=A_i\setminus\bigcup_{j<i}A_j$，即只保留首次在第 $i$ 个事件中出现的结果。这样各 $B_i$ 两两互斥，并且 $\bigcup_i B_i=\bigcup_i A_i$。由可列可加性和 $B_i\subseteq A_i$，有 $P(\bigcup_i A_i)=\sum_iP(B_i)\le\sum_iP(A_i)$。例如投一次公平硬币，令 $A_1=A_2$ 都是正面事件，其余事件都为空集。此时左侧是 $1/2$，右侧为 $1$。`,
    String.raw`Set $B_1=A_1$ and $B_i=A_i\setminus\bigcup_{j<i}A_j$ for $i\ge2$. Each outcome in the union now belongs only to the first event containing it. Thus the $B_i$ are pairwise disjoint and $\bigcup_i B_i=\bigcup_i A_i$. Countable additivity and $B_i\subseteq A_i$ yield $P(\bigcup_i A_i)=\sum_iP(B_i)\le\sum_iP(A_i)$. For a fair coin toss, take $A_1=A_2$ to be heads and all later events empty. The two sides are $1/2$ and $1$.`
  ],
  ["2.3", "calc", 1, 0,
    String.raw`The table gives the joint probability mass function of $X$ and $Y$, with rows indexed by $X$. $$\begin{array}{c|ccc} &Y=0&Y=1&Y=2\\\hline X=0&0.10&0.15&0.25\\X=1&0.20&0.10&0.20\end{array}$$ Which pair equals $(p_Y(1),p_{X\mid Y}(1\mid1))$?`,
    String.raw`下表为 $X,Y$ 的联合概率质量函数，每行对应一个 $X$ 值。$$\begin{array}{c|ccc} &Y=0&Y=1&Y=2\\\hline X=0&0.10&0.15&0.25\\X=1&0.20&0.10&0.20\end{array}$$ 求边缘概率与条件概率组成的有序对 $(p_Y(1),p_{X\mid Y}(1\mid1))$。`,
    [
      [String.raw`$(0.25,0.10)$`, String.raw`$(0.25,0.10)$`],
      [String.raw`$(0.25,0.40)$`, String.raw`$(0.25,0.40)$`],
      [String.raw`$(0.50,0.20)$`, String.raw`$(0.50,0.20)$`],
      [String.raw`$(0.25,0.60)$`, String.raw`$(0.25,0.60)$`]
    ], 1,
    String.raw`固定 $Y=1$，沿该列对所有 $X$ 求和得 $p_Y(1)=0.15+0.10=0.25$。其中 $X=1$ 占的联合概率是 $0.10$。将这一项除以整列之和得 $p_{X\mid Y}(1\mid1)=0.10/0.25=0.40$。若沿行归一化，则计算的是给定 $X$ 时 $Y$ 的条件分布。`,
    String.raw`Fix the column $Y=1$ and sum over $X$ to obtain $p_Y(1)=0.15+0.10=0.25$. The entry for $X=1$ in this column is $0.10$. Dividing by the column total gives $p_{X\mid Y}(1\mid1)=0.10/0.25=0.40$. Row normalization would condition on $X$ instead.`
  ],
  ["2.3", "concept", 1, 0,
    String.raw`For $0\le x,y\le1$ the joint CDF is $F(x,y)=xy[1+(1-x)(1-y)]$. Both variables take values in $[0,1]$. Which conclusion follows?`,
    String.raw`当 $0\le x,y\le1$ 时，联合分布函数为 $F(x,y)=xy[1+(1-x)(1-y)]$。两个变量都在 $[0,1]$ 中取值。可以推出哪个结论？`,
    [
      [String.raw`Both marginals are uniform, and the variables are dependent.`, String.raw`两个边缘分布都是均匀分布，两变量不独立。`],
      [String.raw`Both marginals are uniform, and the variables are independent.`, String.raw`两个边缘分布都是均匀分布，两变量独立。`],
      [String.raw`$F_X(x)=x^2$ and $F_Y(y)=y^2$ on $[0,1]$.`, String.raw`在 $[0,1]$ 上有 $F_X(x)=x^2$ 和 $F_Y(y)=y^2$。`],
      [String.raw`$X=Y$ with probability one.`, String.raw`$X=Y$ 的概率为一。`]
    ], 0,
    String.raw`因 $Y\le1$，故 $F_X(x)=F(x,1)=x$。同理 $F_Y(y)=F(1,y)=y$，两者均服从均匀分布。独立要求对所有 $x,y$ 都有 $F(x,y)=F_X(x)F_Y(y)$，但 $F(1/2,1/2)=5/16\ne1/4$。若两者几乎处处相等，该点联合分布函数应为 $1/2$，也与给定数值不符。`,
    String.raw`Because $Y\le1$, $F_X(x)=F(x,1)=x$. Likewise $F_Y(y)=F(1,y)=y$, so both marginals are uniform. Independence would give $F(x,y)=F_X(x)F_Y(y)$ everywhere, but $F(1/2,1/2)=5/16\ne1/4$. If $X=Y$ almost surely, the joint CDF at that point would instead be $1/2$.`
  ],
  ["2.3", "proof", 2, 0,
    String.raw`Suppose $X,Y$ are independent real random variables and $g,h:\mathbb R\to\mathbb R$ are Borel measurable. Prove that $g(X)$ and $h(Y)$ are independent. Does either function have to be one-to-one?`,
    String.raw`设实随机变量 $X,Y$ 独立，$g,h:\mathbb R\to\mathbb R$ 都是博雷尔可测函数。证明 $g(X)$ 与 $h(Y)$ 独立。是否需要其中某个函数是单射？`,
    null, null,
    String.raw`任取两个博雷尔集 $A,B$。事件 $\{g(X)\in A\}$ 就是 $\{X\in g^{-1}(A)\}$，其中 $g^{-1}(A)=\{x:g(x)\in A\}$ 表示原像。由可测性，$g^{-1}(A)$ 和 $h^{-1}(B)$ 都是博雷尔集。于是独立性给出 $$\begin{aligned}P(g(X)\in A,h(Y)\in B)&=P(X\in g^{-1}(A),Y\in h^{-1}(B))\\&=P(X\in g^{-1}(A))P(Y\in h^{-1}(B))\\&=P(g(X)\in A)P(h(Y)\in B).\end{aligned}$$这对任意 $A,B$ 都成立，故结论成立。原像允许多个输入落在同一输出上，两个函数都无需为单射。`,
    String.raw`Choose any Borel sets $A,B$. The event $\{g(X)\in A\}$ is $\{X\in g^{-1}(A)\}$, where the preimage is $g^{-1}(A)=\{x:g(x)\in A\}$. Both preimages are Borel sets by measurability. Independence therefore gives $$\begin{aligned}P(g(X)\in A,h(Y)\in B)&=P(X\in g^{-1}(A),Y\in h^{-1}(B))\\&=P(X\in g^{-1}(A))P(Y\in h^{-1}(B))\\&=P(g(X)\in A)P(h(Y)\in B).\end{aligned}$$ This holds for every $A,B$, proving independence. Preimages allow many inputs to give the same output, so neither function needs to be one-to-one.`
  ],
  ["2.4", "calc", 1, 0,
    String.raw`A random variable $X$ has density $f(x)=3x^2$ for $0<x<1$ and zero elsewhere. For $g(x)=(1-x)^2$, what is $\mathbb E[g(X)]$?`,
    String.raw`随机变量 $X$ 的密度在 $0<x<1$ 时为 $f(x)=3x^2$，其余处为零。给定 $g(x)=(1-x)^2$，求 $\mathbb E[g(X)]$。`,
    [
      [String.raw`$1/16$`, String.raw`$1/16$`],
      [String.raw`$1/3$`, String.raw`$1/3$`],
      [String.raw`$3/5$`, String.raw`$3/5$`],
      [String.raw`$1/10$`, String.raw`$1/10$`]
    ], 3,
    String.raw`把每个 $g(x)$ 按原变量密度加权后积分，得 $$\mathbb E[g(X)]=\int_0^1(1-x)^2\,3x^2\,dx=3\left(\frac13-\frac24+\frac15\right)=\frac1{10}.$$ 若先求 $\mathbb E X=\int_0^1 3x^3\,dx=3/4$ 再代入函数，会得到 $g(\mathbb E X)=1/16$。非线性函数一般不能这样与期望交换。`,
    String.raw`Weight $g(x)$ by the density of the original variable and integrate to get $$\mathbb E[g(X)]=\int_0^1(1-x)^2\,3x^2\,dx=3\left(\frac13-\frac24+\frac15\right)=\frac1{10}.$$ Evaluating the function at $\mathbb E X=\int_0^1 3x^3\,dx=3/4$ gives $g(\mathbb E X)=1/16$. A nonlinear function and expectation generally cannot be interchanged.`
  ],
  ["2.8", "proof", 1, 0,
    String.raw`Let $X,Y$ be discrete random variables with finite entropies. Starting from $I(X;Y)=H(X)-H(X\mid Y)$ and the entropy chain rule, prove symmetry of mutual information and $I(X;X)=H(X)$. When does $I(X;Y)=H(X)$ hold?`,
    String.raw`设 $X,Y$ 为熵有限的离散随机变量。从 $I(X;Y)=H(X)-H(X\mid Y)$ 和熵的链式法则出发，证明互信息具有对称性，并证明 $I(X;X)=H(X)$。在什么条件下有 $I(X;Y)=H(X)$？`,
    null, null,
    String.raw`链式法则给出 $H(X,Y)=H(Y)+H(X\mid Y)=H(X)+H(Y\mid X)$。将第一种分解中的条件熵代入定义，得 $I(X;Y)=H(X)+H(Y)-H(X,Y)$。用第二种分解得到 $H(Y)-H(Y\mid X)=I(Y;X)$，对称性得证。已知 $X=x$ 时，$X$ 只能取 $x$，故 $H(X\mid X)=0$，即 $I(X;X)=H(X)$。一般地，等号 $I(X;Y)=H(X)$ 等价于 $H(X\mid Y)=0$。条件熵是非负数的加权平均，故每个具有正概率的 $y$ 都必须唯一确定 $X$，反过来也成立。`,
    String.raw`The chain rule gives $H(X,Y)=H(Y)+H(X\mid Y)=H(X)+H(Y\mid X)$. Substituting the first expansion into the definition gives $I(X;Y)=H(X)+H(Y)-H(X,Y)$. The other expansion turns this into $H(Y)-H(Y\mid X)=I(Y;X)$, proving symmetry. Given $X=x$, the value of $X$ is certain, so $H(X\mid X)=0$ and $I(X;X)=H(X)$. In general, equality $I(X;Y)=H(X)$ is equivalent to $H(X\mid Y)=0$. This is a weighted average of nonnegative entropies, so it vanishes exactly when each $y$ of positive probability determines a unique value of $X$.`
  ],
]);

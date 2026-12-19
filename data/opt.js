window.BANK = window.BANK || [];
window.BANK.push(...[
  ["3.1", "concept", 1, 0,
    String.raw`Minimize $f(x)=x^2$ over $0<x\le 2$. Which statement is correct?`,
    String.raw`在 $0<x\le 2$ 上最小化 $f(x)=x^2$。哪个说法正确？`,
    [[String.raw`The minimizer is zero.`, String.raw`最小点为零。`], [String.raw`The infimum is zero and is never attained.`, String.raw`下确界为零，但不能取到。`], [String.raw`The minimum is four.`, String.raw`最小值为四。`], [String.raw`The function is unbounded below.`, String.raw`函数无下界。`]],
    1,
    String.raw`每个可行点都满足 $x^2>0$，所以零是下界且无法取到。取 $x_k=1/k$，则 $f(x_k)=1/k^2\to 0$，说明没有更大的下界。因此下确界为零，却不存在最小点。`,
    String.raw`Every feasible $x$ gives $x^2>0$, so zero is a lower bound and is unattainable. The feasible sequence $x_k=1/k$ gives $f(x_k)=1/k^2\to 0$. No larger lower bound works. Thus the infimum is zero and there is no minimizer.`
  ],
  ["3.1", "concept", 1, 0,
    String.raw`Which assumption on a nonempty set $C\subseteq\mathbb R^n$ guarantees that every continuous real-valued function on $C$ attains both extrema?`,
    String.raw`对非空集合 $C\subseteq\mathbb R^n$，下列哪个条件能保证其上每个连续实值函数都取到最大值和最小值？`,
    [[String.raw`It is closed.`, String.raw`闭。`], [String.raw`It is bounded.`, String.raw`有界。`], [String.raw`It is convex.`, String.raw`凸。`], [String.raw`It is closed and bounded.`, String.raw`闭且有界。`]],
    3,
    String.raw`在有限维欧氏空间中，闭且有界等价于紧。极值定理保证连续函数在非空紧集上取得两个极值。$f(x)=x$ 在闭凸集 $\mathbb R$ 上无界，在有界凸集 $(0,1)$ 上也取不到端点值。求最大值也可转化为最小化 $-f$。单位球面虽然紧，却不是凸集，因为相反两单位向量的中点为零。`,
    String.raw`In finite-dimensional Euclidean space, closed and bounded sets are compact. The extreme value theorem then gives both extrema. For counterexamples, $f(x)=x$ is unbounded on the closed convex set $\mathbb R$ and misses both endpoint values on the bounded convex set $(0,1)$. Maximizing $f$ is also equivalent to minimizing $-f$. The unit sphere is compact but fails convexity because the midpoint of opposite unit vectors is zero.`
  ],
  ["3.1", "calc", 1, 0,
    String.raw`Let $A=\operatorname{diag}(-2,5)$. For unit vectors $x,y$, what are the respective minima of $x^\top Ax$ and $x^\top Ay$ when $x,y$ may be chosen independently in the second problem?`,
    String.raw`令 $A=\operatorname{diag}(-2,5)$。对单位向量 $x,y$，依次求 $x^\top Ax$ 和 $x^\top Ay$ 的最小值。第二问中两个向量可以独立选择。`,
    [[String.raw`$(-2,-5)$`, String.raw`$(-2,-5)$`], [String.raw`$(-5,-5)$`, String.raw`$(-5,-5)$`], [String.raw`$(-2,-2)$`, String.raw`$(-2,-2)$`], [String.raw`$(2,-5)$`, String.raw`$(2,-5)$`]],
    0,
    String.raw`第一式为 $-2x_1^2+5x_2^2=-2+7x_2^2$，取 $x=e_1$ 达到 $-2$。第二式满足 $x^\top Ay\ge-\|Ay\|\ge-5$，因为 $\|Ay\|^2=4y_1^2+25y_2^2\le25$。取 $x=-e_2,y=e_2$ 达到 $-5$。一般而言，单位向量在标准正交特征基下的坐标 $a_i$ 满足 $\sum_i a_i^2=1$，故 $x^\top Ax=\sum_i a_i^2\lambda_i$ 是特征值的加权平均。`,
    String.raw`The first expression is $-2x_1^2+5x_2^2=-2+7x_2^2$, minimized at $x=e_1$. For the second, $x^\top Ay\ge-\|Ay\|\ge-5$ since $\|Ay\|^2=4y_1^2+25y_2^2\le25$. The pair $x=-e_2,y=e_2$ attains $-5$. More generally, in an orthonormal eigenbasis the coordinates of a unit vector satisfy $\sum_i a_i^2=1$. Thus $x^\top Ax=\sum_i a_i^2\lambda_i$ is a weighted average of the eigenvalues.`
  ],
  ["3.1", "proof", 2, 1,
    String.raw`Let $A\in\mathbb R^{n\times n}$ be symmetric. Use an algebraic argument to solve $$\min_{x,y\in\mathbb R^n} x^\top Ay\quad\text{subject to}\quad x^\top x=1,\quad y^\top y=1.$$ Give the minimum and a minimizing pair.`,
    String.raw`设 $A\in\mathbb R^{n\times n}$ 为实对称矩阵。用代数方法求解 $$\min_{x,y\in\mathbb R^n} x^\top Ay,\qquad x^\top x=1,\quad y^\top y=1.$$ 求最小值并给出一组达到它的向量。`,
    null,
    null,
    String.raw`取标准正交特征基 $q_i$，满足 $Aq_i=\lambda_iq_i$。写 $x=\sum_i a_iq_i,\ y=\sum_i b_iq_i$，则两组系数的平方和均为 $1$。记 $c=\max_i|\lambda_i|$。由正交性和柯西不等式，
$$x^\top Ay=\sum_i\lambda_i a_i b_i\ge -c\sum_i|a_i b_i|\ge -c\sqrt{\sum_i a_i^2\sum_i b_i^2}=-c.$$

选 $|\lambda_j|=c$，令 $y=q_j$。若 $\lambda_j\ge0$ 取 $x=-q_j$，否则取 $x=q_j$，均有单位长度且目标值为 $-c$。因此最小值为 $-\max_i|\lambda_i|$。$A=0$ 时所有可行对均最优。`,
    String.raw`Choose an orthonormal eigenbasis $Aq_i=\lambda_iq_i$. Write $x=\sum_i a_iq_i$ and $y=\sum_i b_iq_i$. The squared coefficients sum to one for each vector. With $c=\max_i|\lambda_i|$, orthogonality and Cauchy–Schwarz give
$$x^\top Ay=\sum_i\lambda_i a_i b_i\ge -c\sum_i|a_i b_i|\ge -c\sqrt{\sum_i a_i^2\sum_i b_i^2}=-c.$$

Choose $j$ with $|\lambda_j|=c$ and let $y=q_j$. Take $x=-q_j$ if $\lambda_j\ge0$ and $x=q_j$ otherwise. Both vectors have unit length and the value is $-c$, proving optimality. If $A=0$, every feasible pair minimizes the objective.`
  ],
  ["3.2", "calc", 1, 0,
    String.raw`Set $f(x,y)=x^2+xy+2y^2$ and $\phi(t)=f(1+t,-1+2t)$. Find $(\phi'(0),\phi''(0))$.`,
    String.raw`设 $f(x,y)=x^2+xy+2y^2$，$\phi(t)=f(1+t,-1+2t)$。求 $(\phi'(0),\phi''(0))$。`,
    [[String.raw`$(-5,11)$`, String.raw`$(-5,11)$`], [String.raw`$(5,22)$`, String.raw`$(5,22)$`], [String.raw`$(-5,22)$`, String.raw`$(-5,22)$`], [String.raw`$(-5,18)$`, String.raw`$(-5,18)$`]],
    2,
    String.raw`梯度在 $(1,-1)$ 为 $(1,-3)^\top$。方向 $d=(1,2)^\top$，所以 $\phi'(0)=(1,-3)d=-5$。海森矩阵为 $H=\begin{pmatrix}2&1\\1&4\end{pmatrix}$，于是 $\phi''(0)=d^\top Hd=4+18=22$。泰勒式中 $t^2$ 的系数才是 $11$。`,
    String.raw`The gradient at $(1,-1)$ is $(1,-3)^\top$. For $d=(1,2)^\top$, the chain rule gives $\phi'(0)=(1,-3)d=-5$. The Hessian is $H=\begin{pmatrix}2&1\\1&4\end{pmatrix}$, so $\phi''(0)=d^\top Hd=4+18=22$. The coefficient of $t^2$ in the Taylor expansion is $11$.`
  ],
  ["3.2", "concept", 1, 0,
    String.raw`For a twice continuously differentiable function on $\mathbb R^n$, which condition is sufficient for a strict local minimum at a stationary point?`,
    String.raw`对 $\mathbb R^n$ 上二阶连续可微的函数，在驻点处满足以下哪个条件足以保证严格局部极小？`,
    [[String.raw`The Hessian is positive semidefinite.`, String.raw`海森矩阵半正定。`], [String.raw`The Hessian has positive trace.`, String.raw`海森矩阵的迹为正。`], [String.raw`The Hessian has both positive and negative eigenvalues.`, String.raw`海森矩阵有正、负两种特征值。`], [String.raw`The Hessian is positive definite.`, String.raw`海森矩阵正定。`]],
    3,
    String.raw`正定时最小特征值 $m>0$。驻点处一阶项为零，故增量至少为 $\tfrac m2\|h\|^2+o(\|h\|^2)$，小的非零 $h$ 使它为正。$-x^4$ 说明半正定不足，$2x^2-y^2$ 的海森矩阵迹为正但原点是鞍点。内点局部极小值处二阶必要条件是半正定。沿任意 $d$ 的增量除以 $t^2/2$ 再令 $t\to0$，即得 $d^\top H d\ge0$。`,
    String.raw`Positive definiteness gives a smallest eigenvalue $m>0$. The linear term vanishes, so the increase is at least $\tfrac m2\|h\|^2+o(\|h\|^2)$, positive for small nonzero $h$. The origin of $-x^4$ shows why semidefiniteness is insufficient. The saddle $2x^2-y^2$ has positive Hessian trace. Semidefiniteness is necessary at an interior local minimum. Divide the nonnegative increment along $td$ by $t^2/2$ and let $t\to0$ to obtain $d^\top H d\ge0$ for every $d$.`
  ],
  ["3.2", "concept", 1, 0,
    String.raw`For a smooth scalar function, the first nonzero derivative of positive order at $0$ is $f^{(5)}(0)=120$. What follows?`,
    String.raw`对光滑的一元函数，在原点的各正阶导数中，首个非零项是 $f^{(5)}(0)=120$。可以得出什么结论？`,
    [[String.raw`Zero is a strict local maximum.`, String.raw`零是严格局部极大点。`], [String.raw`Zero is stationary but is neither a local maximum nor a local minimum.`, String.raw`零是驻点，但既非局部极大点，也非局部极小点。`], [String.raw`Zero is a strict local minimum.`, String.raw`零是严格局部极小点。`], [String.raw`The first derivative at zero is positive.`, String.raw`零点处一阶导数为正。`]],
    1,
    String.raw`一阶导数为零。由泰勒展开，$f(h)-f(0)=120h^5/5!+o(h^5)=h^5+o(h^5)$。首项是奇次幂，原点两侧的函数增量异号，故无局部极值。若首个非零导数为偶数阶，则其符号为正时得到严格局部极小值，为负时得到严格局部极大值。`,
    String.raw`The first derivative vanishes. Taylor expansion yields $f(h)-f(0)=120h^5/5!+o(h^5)=h^5+o(h^5)$. The leading term has odd degree, so the increments have opposite signs on opposite sides of zero. When the first nonzero derivative has even order, a positive sign gives a strict local minimum and a negative sign gives a strict local maximum.`
  ],
  ["3.2", "proof", 1, 0,
    String.raw`Suppose $x_*$ locally minimizes differentiable $f$ on $C$. For every $d$ with $x_*+td\in C$ for all sufficiently small $t>0$, prove $\nabla f(x_*)^\top d\ge0$. Deduce the interior condition and give a boundary example with nonzero gradient.`,
    String.raw`设 $x_*$ 是可微函数 $f$ 在 $C$ 上的局部最小点。若对充分小的 $t>0$ 有 $x_*+td\in C$，证明 $\nabla f(x_*)^\top d\ge0$。推出内点处的一阶条件，再给出一个梯度非零的边界最优点例子。`,
    null,
    null,
    String.raw`局部最优性给出 $f(x_*+td)-f(x_*)\ge0$。除以正数 $t$，令 $t\downarrow0$，差商趋于 $\nabla f(x_*)^\top d$。在内点，$d,-d$ 均可行，两个内积互为相反数且非负，故均为零。取 $d=\nabla f(x_*)$ 即知梯度为零。在 $C=[0,\infty)$ 上最小化 $f(x)=x$ 时，$0$ 为最优点且 $f'(0)=1$，此时仅要求 $d\ge0$ 的方向导数非负。`,
    String.raw`Local minimality gives $f(x_*+td)-f(x_*)\ge0$. Divide by $t>0$ and let $t\downarrow0$ to obtain the directional derivative inequality. At an interior point both $d$ and $-d$ are feasible, so both inner products must be zero. Taking $d=\nabla f(x_*)$ gives a zero gradient. For $f(x)=x$ on $[0,\infty)$, the minimizer is zero with $f'(0)=1$. Only directions $d\ge0$ are feasible there.`
  ],
  ["3.3", "concept", 1, 0,
    String.raw`Let $f$ be convex on a convex set $C$. Which statement always holds?`,
    String.raw`设 $f$ 在凸集 $C$ 上为凸函数。下列哪个命题总成立？`,
    [[String.raw`A local minimizer is a global minimizer.`, String.raw`局部最小点一定是全局最小点。`], [String.raw`A global minimizer must exist.`, String.raw`一定存在全局最小点。`], [String.raw`The minimizer is unique whenever it exists.`, String.raw`只要存在最小点，它就唯一。`], [String.raw`Every midpoint of two points of $C$ lies on its boundary.`, String.raw`集合中任意两点的中点都在边界上。`]],
    0,
    String.raw`若有 $f(y)<f(x_*)$，凸性给出 $f((1-t)x_*+ty)\le(1-t)f(x_*)+tf(y)<f(x_*)$。取充分小的 $t>0$ 即与局部最优矛盾。$e^x$ 在实轴上无最小点，常函数可有多个最小点。严格凸性保证最小点至多一个，因为两个不同最小点的中点会有更低的函数值。`,
    String.raw`If $f(y)<f(x_*)$, then $f((1-t)x_*+ty)\le(1-t)f(x_*)+tf(y)<f(x_*)$ for $0<t<1$. The segment is feasible, contradicting local optimality for small $t$. Existence can fail for $e^x$ on the real line. A constant function can have many minimizers. Strict convexity ensures at most one. Indeed, the midpoint of two distinct minimizers would have a lower value under strict convexity.`
  ],
  ["3.3", "calc", 1, 0,
    String.raw`For which real $a$ is $f(x,y)=x^2+2axy+4y^2$ convex on $\mathbb R^2$?`,
    String.raw`实参数 $a$ 取何值时，$f(x,y)=x^2+2axy+4y^2$ 在 $\mathbb R^2$ 上凸？`,
    [[String.raw`$|a|<2$`, String.raw`$|a|<2$`], [String.raw`$a\ge0$`, String.raw`$a\ge0$`], [String.raw`$|a|\le2$`, String.raw`$|a|\le2$`], [String.raw`$|a|\ge2$`, String.raw`$|a|\ge2$`]],
    2,
    String.raw`配方得 $f=(x+ay)^2+(4-a^2)y^2$。当 $|a|\le2$ 时，这是两个凸函数的非负加权和。若 $|a|>2$，沿 $(x,y)=(-at,t)$ 得到开口向下的抛物线 $(4-a^2)t^2$。端点处仍凸，但不严格凸。此题也可检验海森矩阵 $\begin{pmatrix}2&2a\\2a&8\end{pmatrix}$ 的半正定性。一般不能只看顺序主子式非负，例如 $\operatorname{diag}(0,-1)$ 的两个顺序主子式都为零，却有负特征值。`,
    String.raw`Complete the square to get $f=(x+ay)^2+(4-a^2)y^2$. For $|a|\le2$ this is a nonnegative combination of convex functions. For $|a|>2$, restriction to $(-at,t)$ gives the concave quadratic $(4-a^2)t^2$. The endpoints preserve convexity but lose strict convexity. Equivalently, test the Hessian $\begin{pmatrix}2&2a\\2a&8\end{pmatrix}$ for positive semidefiniteness. Nonnegative leading principal minors alone are insufficient in general. For example, $\operatorname{diag}(0,-1)$ has two zero leading minors and a negative eigenvalue.`
  ],
  ["3.3", "proof", 2, 0,
    String.raw`Let $f$ be differentiable on an open convex set. Prove that convexity is equivalent to $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$ for all $x,y$. Then deduce $f(\sum_i w_i x_i)\le\sum_i w_i f(x_i)$ for finitely many points, $w_i\ge0$ and $\sum_iw_i=1$.`,
    String.raw`设 $f$ 在开凸集上可微。证明凸性等价于对任意 $x,y$ 均有 $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$。再对有限多个点、非负权重 $w_i$ 且 $\sum_iw_i=1$，推出 $f(\sum_i w_i x_i)\le\sum_i w_i f(x_i)$。`,
    null,
    null,
    String.raw`凸性给出 $f(x+t(y-x))-f(x)\le t(f(y)-f(x))$。除以 $t>0$ 并令 $t\downarrow0$，即得支撑不等式。

反过来，令 $z=\sum_i w_i x_i$。由集合的凸性，$z$ 在定义域中。以 $z$ 为基点分别对每个 $x_i$ 写支撑不等式，乘以 $w_i$ 并求和，
$$\sum_iw_i f(x_i)\ge f(z)+\nabla f(z)^\top\sum_iw_i(x_i-z)=f(z).$$
这就是多点不等式。取两个点、权重 $1-t,t$ 即得凸性。

进一步，若 $f$ 二阶连续可微，令 $y=x+td$，用二阶泰勒展开消去支撑不等式中的常数项和一阶项，除以 $t^2/2$ 后取极限可得 $d^\top\nabla^2 f(x)d\ge0$。反过来，若海森矩阵处处半正定，则沿任意线段二阶导数非负，一阶导数不减，积分便得到支撑不等式。`,
    String.raw`Convexity gives $f(x+t(y-x))-f(x)\le t(f(y)-f(x))$. Divide by $t>0$ and let $t\downarrow0$ to get the supporting inequality.

Conversely, put $z=\sum_i w_i x_i$ in the convex domain. Apply the supporting inequality at $z$ to each $x_i$, multiply by $w_i$ and sum:
$$\sum_iw_i f(x_i)\ge f(z)+\nabla f(z)^\top\sum_iw_i(x_i-z)=f(z).$$
This proves the finite weighted inequality. Two points with weights $1-t,t$ give convexity.

For twice continuously differentiable $f$, take $y=x+td$ and cancel the constant and linear terms in the supporting inequality using Taylor expansion. Dividing by $t^2/2$ and passing to the limit gives $d^\top\nabla^2 f(x)d\ge0$. Conversely, a positive semidefinite Hessian everywhere gives a nonnegative second derivative along each segment. Its first derivative is nondecreasing, so integration yields the supporting inequality.`
  ],
  ["3.3", "proof", 2, 2,
    String.raw`Minimize $f(x)=\tfrac12 x^\top Ax+b^\top x$ subject to $-1\le x_i\le1$ for $i=1,2,3$, where $$A=\begin{pmatrix}13&12&-2\\12&17&6\\-2&6&12\end{pmatrix},\qquad b=\begin{pmatrix}-22\\-14.5\\13\end{pmatrix}.$$
(a) Find the gradient and Hessian. (b) Prove that $x_*=(1,\frac12,-1)^\top$ is optimal.`,
    String.raw`在 $-1\le x_i\le1$（$i=1,2,3$）下最小化 $f(x)=\tfrac12 x^\top Ax+b^\top x$，其中
$$A=\begin{pmatrix}13&12&-2\\12&17&6\\-2&6&12\end{pmatrix},\qquad b=\begin{pmatrix}-22\\-14.5\\13\end{pmatrix}.$$
（1）求梯度和海森矩阵。（2）证明 $x_*=(1,\frac12,-1)^\top$ 为最优解。`,
    null,
    null,
    String.raw`（1）二次项对 $x$ 求导得 $\frac12(A+A^\top)x$。由对称性，$\nabla f=Ax+b$，再求导得 $\nabla^2 f=A$。

（2）顺序主子式依次为 $13$、$13\cdot17-12^2=77$、$13(204-36)-12(144+12)-2(72+34)=100$，均正，故 $A$ 正定。代入可行点得 $Ax_*=(21,14.5,-11)^\top$，故 $g=\nabla f(x_*)=(-1,0,2)^\top$。令 $h=x-x_*$，
$$f(x)-f(x_*)=g^\top h+\tfrac12h^\top Ah\ge(1-x_1)+2(x_3+1)\ge0.$$
末步由上下界得到。$h\ne0$ 时二次项严格为正，故解唯一。一般的可微凸目标在凸集上也适用同一判据。连接 $x_*$ 与任一可行点 $x$ 的线段可行，故最优性要求 $\nabla f(x_*)^\top(x-x_*)\ge0$，反过来由支撑不等式即可证明最优。`,
    String.raw`(a) The quadratic term has gradient $\tfrac12(A+A^\top)x$. By symmetry, $\nabla f=Ax+b$ and $\nabla^2 f=A$.

(b) The leading principal minors are $13$, $13\cdot17-12^2=77$ and $13(204-36)-12(144+12)-2(72+34)=100$. All are positive, so $A$ is positive definite. At the feasible point $x_*$, $Ax_*=(21,14.5,-11)^\top$, hence $g=\nabla f(x_*)=(-1,0,2)^\top$. For $h=x-x_*$,
$$f(x)-f(x_*)=g^\top h+\tfrac12h^\top Ah\ge(1-x_1)+2(x_3+1)\ge0.$$
The box constraints give the last inequality. The quadratic term is strictly positive for nonzero $h$, so the minimizer is unique. For a general differentiable convex objective on a convex set, the segment from $x_*$ to any feasible $x$ is feasible. Optimality thus requires $\nabla f(x_*)^\top(x-x_*)\ge0$, which is also sufficient by the supporting inequality.`
  ],
  ["3.3", "proof", 2, 3,
    String.raw`For real $x,y,p$, consider $$f(x,y)=p(x^2+y^2-2x-2y)+(xy-1)^2.$$
(a) Find a single point $(x_0,y_0)$ that is stationary for every $p$. (b) Determine all $p$ for which $f$ is convex in a neighborhood of this point. Justify both answers.`,
    String.raw`对实数 $x,y,p$，考虑函数 $$f(x,y)=p(x^2+y^2-2x-2y)+(xy-1)^2.$$
（1）找出对所有 $p$ 都成立的同一个驻点 $(x_0,y_0)$。（2）求 $f$ 在该点某个邻域内为凸函数时 $p$ 的全部取值。两问均须证明。`,
    null,
    null,
    String.raw`（1）$f_x=2p(x-1)+2y(xy-1)$，$f_y=2p(y-1)+2x(xy-1)$。要对每个 $p$ 都为零，两式中 $p$ 的系数必须为零，得 $x=y=1$，其余项也同时为零。

（2）求二阶导数得
$$H=\begin{pmatrix}2p+2y^2&4xy-2\\4xy-2&2p+2x^2\end{pmatrix}.$$
在 $(1,1)$，沿 $(1,-1)$ 与 $(1,1)$ 的特征值分别为 $2p$ 和 $2p+4$。若 $p<0$，中心已有负特征值。若 $p>0$，中心正定，顺序主子式连续，故在某个开球内保持正定。

当 $p=0$，取 $x=1,y>1$，则 $\det H=4y^2-(4y-2)^2=4(1-y)(3y-1)<0$。这样的点任意接近中心，排除了凸邻域。答案为 $p>0$。`,
    String.raw`(a) We have $f_x=2p(x-1)+2y(xy-1)$ and $f_y=2p(y-1)+2x(xy-1)$. For both to vanish for every $p$, their coefficients of $p$ must vanish. This gives $x=y=1$, which also cancels the remaining terms.

(b) Differentiating again yields
$$H=\begin{pmatrix}2p+2y^2&4xy-2\\4xy-2&2p+2x^2\end{pmatrix}.$$
At $(1,1)$ the eigenvalues along $(1,-1)$ and $(1,1)$ are $2p$ and $2p+4$. For $p<0$ there is a negative eigenvalue at the center. For $p>0$ both leading principal minors are positive there and stay positive on some open ball by continuity.

For $p=0$, take $x=1,y>1$. Then $\det H=4y^2-(4y-2)^2=4(1-y)(3y-1)<0$. Such points occur in every neighborhood, excluding convexity. Exactly $p>0$ works.`
  ],
  ["3.4", "calc", 1, 0,
    String.raw`Minimize $3x+4y$ subject to $x^2+y^2=1$. Which pair gives the minimizer and the multiplier for $\mathcal L=3x+4y-\lambda(x^2+y^2-1)$?`,
    String.raw`在 $x^2+y^2=1$ 下最小化 $3x+4y$。若 $\mathcal L=3x+4y-\lambda(x^2+y^2-1)$，最小点和乘子分别是多少？`,
    [[String.raw`$(3/5,4/5),\ 5/2$`, String.raw`$(3/5,4/5),\ 5/2$`], [String.raw`$(-3/5,-4/5),\ -5/2$`, String.raw`$(-3/5,-4/5),\ -5/2$`], [String.raw`$(-3/5,-4/5),\ 5/2$`, String.raw`$(-3/5,-4/5),\ 5/2$`], [String.raw`$(-4/5,-3/5),\ -5/2$`, String.raw`$(-4/5,-3/5),\ -5/2$`]],
    1,
    String.raw`柯西不等式给出 $3x+4y\ge-5$，取单位向量 $(-3,-4)/5$ 达到下界。驻点方程为 $(3,4)=2\lambda(x,y)$，代入得 $\lambda=-5/2$。等式乘子允许为负。从几何上看，沿圆周的可微曲线在该点的切向量同时垂直于约束梯度和目标梯度，故两个梯度平行。`,
    String.raw`Cauchy–Schwarz gives $3x+4y\ge-5$, attained by the unit vector $(-3,-4)/5$. Stationarity requires $(3,4)=2\lambda(x,y)$, hence $\lambda=-5/2$. Equality multipliers may be negative. Geometrically, the tangent to the circle at the minimum is orthogonal to both the constraint gradient and the objective gradient, making these gradients parallel.`
  ],
  ["3.4", "concept", 1, 0,
    String.raw`For an inequality $c(x)\ge0$ with multiplier term $-\mu c(x)$, which conclusion follows from the KKT conditions at $x_*$?`,
    String.raw`对于不等式 $c(x)\ge0$ 和乘子项 $-\mu c(x)$，由 $x_*$ 处的卡鲁什、库恩、塔克条件可以推出什么？`,
    [[String.raw`$c(x_*)=0\Rightarrow \mu>0$`, String.raw`$c(x_*)=0\Rightarrow \mu>0$`], [String.raw`$\mu=0\Rightarrow c(x_*)>0$`, String.raw`$\mu=0\Rightarrow c(x_*)>0$`], [String.raw`$\mu<0$`, String.raw`$\mu<0$`], [String.raw`$c(x_*)>0\Rightarrow \mu=0$`, String.raw`$c(x_*)>0\Rightarrow \mu=0$`]],
    3,
    String.raw`对偶可行性和互补松弛要求 $\mu\ge0$、$\mu c(x_*)=0$。若 $c(x_*)>0$，只能有 $\mu=0$。反向不成立，例如在 $x\ge0$ 下最小化 $x^2$，原点处 $2x-\mu=0$ 给出 $\mu=0$，但约束仍活跃。对可行方向 $d$，活跃约束满足 $\nabla c(x_*)^\top d\ge0$，等式约束满足 $\nabla h(x_*)^\top d=0$。代入驻点方程，非负乘子保证 $\nabla f(x_*)^\top d\ge0$。`,
    String.raw`Dual feasibility and complementary slackness give $\mu\ge0$ and $\mu c(x_*)=0$. A strictly positive constraint value forces $\mu=0$. For the converse, minimize $x^2$ under $x\ge0$. At zero, $2x-\mu=0$ gives $\mu=0$ even though the constraint is active. For a feasible direction $d$, active inequalities satisfy $\nabla c(x_*)^\top d\ge0$ and equalities satisfy $\nabla h(x_*)^\top d=0$. Substitution into stationarity with nonnegative inequality multipliers gives $\nabla f(x_*)^\top d\ge0$.`
  ],
  ["3.4", "proof", 1, 0,
    String.raw`Give a one-dimensional equality-constrained problem with a global minimizer but no Lagrange multiplier satisfying stationarity there. Explain which constraint qualification fails.`,
    String.raw`构造一个一维等式约束问题，它有全局最小点，但该点不存在能满足驻点条件的拉格朗日乘子。解释哪个约束资格条件失效。`,
    null,
    null,
    String.raw`在 $h(x)=x^2=0$ 下最小化 $f(x)=x$。唯一可行点 $0$ 必为全局最小点。拉格朗日函数为 $x-\lambda x^2$，导数在零点恒为 $1$，任意乘子均不满足驻点条件。此处 $h'(0)=0$，单个零向量线性相关，故线性无关约束资格条件失效。若目标与约束连续可微且活跃约束梯度线性无关，则局部极小点处存在唯一一组满足一阶条件的乘子。`,
    String.raw`Minimize $f(x)=x$ subject to $h(x)=x^2=0$. The only feasible point, zero, is globally optimal. The derivative of $x-\lambda x^2$ at zero equals one for every multiplier, so stationarity fails. Since $h'(0)=0$, the active gradient set contains only the zero vector, violating LICQ. With continuously differentiable data and linearly independent active gradients, a local minimizer has a unique set of first-order multipliers.`
  ],
  ["3.4", "proof", 2, 4,
    String.raw`Let $A\in\mathbb R^{m\times n}$ have rank $m$. For $b\in\mathbb R^n$, assume $b^\top Pb>0$, where $P=I-A^\top(AA^\top)^{-1}A$. Consider $$\min_x b^\top x\quad\text{subject to}\quad Ax=0,\quad x^\top x\le1.$$
(a) Prove LICQ at every feasible point. (b) Find a point satisfying the KKT conditions and its multipliers.`,
    String.raw`设 $A\in\mathbb R^{m\times n}$ 的秩为 $m$，$b\in\mathbb R^n$，$P=I-A^\top(AA^\top)^{-1}A$，且 $b^\top Pb>0$。考虑 $$\min_x b^\top x,\quad Ax=0,\quad x^\top x\le1.$$
（1）证明每个可行点都满足线性无关约束资格条件。（2）求满足卡鲁什、库恩、塔克条件的点及相应乘子。`,
    null,
    null,
    String.raw`（1）满行秩保证各等式梯度线性无关。球内只有这些约束活跃。球面上再加入 $1-\|x\|^2$ 的梯度 $-2x$。若 $A^\top u-2vx=0$，左乘 $x^\top$，利用 $Ax=0,\ \|x\|=1$ 得 $-2v=0$。于是 $A^\top u=0$，由满行秩得 $u=0$。

（2）用 $\mathcal L=b^\top x-\lambda^\top Ax-\mu(1-x^\top x)$。驻点条件 $b-A^\top\lambda+2\mu x=0$ 左乘 $A$ 得 $\lambda_*=(AA^\top)^{-1}Ab$。满行秩使 $AA^\top$ 正定。代回得 $Pb+2\mu x=0$。

由 $AP=0,\ P^\top=P,\ P^2=P$ 得 $s=\|Pb\|=\sqrt{b^\top Pb}>0$。故 $\mu\ge0$ 不能为零。互补松弛给出 $\|x\|=1$，于是 $2\mu=s$。取
$$x_*=-Pb/s,\qquad \mu_*=s/2.$$
由 $AP=0$ 和 $s=\|Pb\|$ 可验原问题可行，乘子非负、互补和驻点条件也都满足。`,
    String.raw`(a) Full row rank makes the equality gradients independent. Inside the ball these are the only active gradients. On its surface include $-2x$, the gradient of $1-\|x\|^2$. If $A^\top u-2vx=0$, multiply by $x^\top$. Since $Ax=0$ and $\|x\|=1$, we get $-2v=0$. Now $A^\top u=0$ implies $u=0$ by full row rank.

(b) Take $\mathcal L=b^\top x-\lambda^\top Ax-\mu(1-x^\top x)$. Multiply stationarity $b-A^\top\lambda+2\mu x=0$ by $A$ to obtain $\lambda_*=(AA^\top)^{-1}Ab$. Full row rank makes $AA^\top$ positive definite. Substitution gives $Pb+2\mu x=0$.

Since $AP=0$, $P^\top=P$ and $P^2=P$, we have $s=\|Pb\|=\sqrt{b^\top Pb}>0$. Thus $\mu\ge0$ cannot vanish. Complementary slackness forces $\|x\|=1$, giving $2\mu=s$. Take
$$x_*=-Pb/s,\qquad \mu_*=s/2.$$
The identities $AP=0$ and $s=\|Pb\|$ verify primal feasibility. Dual feasibility, complementarity and stationarity all hold.`
  ],
  ["3.5", "concept", 1, 0,
    String.raw`Consider minimizing $f(x)$ with $h(x)=0,\ c(x)\ge0$. Write $q(\lambda,\mu)=\inf_x[f(x)-\lambda^\top h(x)-\mu^\top c(x)]$ and let $p^*$ be the finite primal optimal value. Which statement holds without convexity?`,
    String.raw`考虑在 $h(x)=0,\ c(x)\ge0$ 下最小化 $f(x)$。记 $q(\lambda,\mu)=\inf_x[f(x)-\lambda^\top h(x)-\mu^\top c(x)]$，原问题最优值 $p^*$ 有限。不假设凸性时，哪一项必然成立？`,
    [[String.raw`$q(\lambda,\mu)\ge p^*$ for every $\mu\ge0$`, String.raw`对任意 $\mu\ge0$，都有 $q(\lambda,\mu)\ge p^*$`], [String.raw`$q(\lambda,\mu)=p^*$ for every $\mu\ge0$`, String.raw`对任意 $\mu\ge0$，都有 $q(\lambda,\mu)=p^*$`], [String.raw`$q(\lambda,\mu)\le p^*$ for any $\lambda$ and $\mu\ge0$`, String.raw`对任意 $\lambda$ 与 $\mu\ge0$，都有 $q(\lambda,\mu)\le p^*$`], [String.raw`$q(\lambda,\mu)\le p^*$ for arbitrary signs of both multipliers`, String.raw`两个乘子均可任取符号，仍保证 $q(\lambda,\mu)\le p^*$`]],
    2,
    String.raw`任取可行点 $x$。等式项为零，故 $\lambda$ 不受符号限制。由 $c(x)\ge0,\ \mu\ge0$ 得 $-\mu^\top c(x)\le0$。因此 $q(\lambda,\mu)\le \mathcal L(x,\lambda,\mu)\le f(x)$。对可行点取下确界就得到弱对偶。若允许 $\mu<0$，取常函数 $f=0,c=1,\mu=-1$ 即有 $q=1>p^*=0$。`,
    String.raw`Fix a feasible $x$. The equality term vanishes for every $\lambda$. Since $c(x)\ge0$ and $\mu\ge0$, the inequality term is nonpositive. Thus $q(\lambda,\mu)\le\mathcal L(x,\lambda,\mu)\le f(x)$. Taking the infimum over feasible points proves weak duality. A negative multiplier can break it. For $f=0,c=1,\mu=-1$ we have $q=1>p^*=0$.`
  ],
  ["3.5", "calc", 1, 0,
    String.raw`Minimize $x^2$ over $x\ge 2$. For $\mathcal L=x^2-\mu(x-2)$ with $\mu\ge0$, find the optimal multiplier and dual value $(\mu^*,q^*)$.`,
    String.raw`在 $x\ge2$ 上最小化 $x^2$。取 $\mathcal L=x^2-\mu(x-2)$，其中 $\mu\ge0$。求最优乘子和对偶最优值 $(\mu^*,q^*)$。`,
    [[String.raw`$(4,4)$`, String.raw`$(4,4)$`], [String.raw`$(2,4)$`, String.raw`$(2,4)$`], [String.raw`$(0,0)$`, String.raw`$(0,0)$`], [String.raw`$(4,-4)$`, String.raw`$(4,-4)$`]],
    0,
    String.raw`先对不受约束的 $x$ 配方，$\mathcal L=(x-\mu/2)^2+2\mu-\mu^2/4$，故 $q(\mu)=4-(\mu-4)^2/4$。在 $\mu\ge0$ 上最大化得到 $\mu^*=4$，对偶最优值为 $4$。原问题取 $x=2$ 也得到 $4$，两值相等。此处目标凸、约束仿射，且 $x=3$ 严格可行，满足 Slater 条件。对全空间上取有限值、目标凸、等式仿射且 $c_i\ge0$ 中各 $c_i$ 为凹函数的问题，若原最优值有限，存在满足等式并使所有 $c_i>0$ 的点，就能由 Slater 定理保证强对偶且对偶最优值可达。`,
    String.raw`Complete the square in the unrestricted variable $x$ to obtain $\mathcal L=(x-\mu/2)^2+2\mu-\mu^2/4$. Hence $q(\mu)=4-(\mu-4)^2/4$ is maximized on $\mu\ge0$ at $\mu^*=4$ with value $4$. The primal point $x=2$ attains the same value. Slater's condition holds because the objective is convex, the constraint is affine and $x=3$ is strictly feasible. For finite-valued functions on the full space, a convex objective, affine equalities, concave $c_i$ in $c_i\ge0$ and a finite primal value, Slater's theorem guarantees strong duality and dual attainment if some point satisfies all equalities and every $c_i>0$.`
  ],
  ["3.5", "proof", 1, 0,
    String.raw`Suppose $\mathcal L(x,u)$ is affine in the multipliers $u$ for each $x$. Show that $q(u)=\inf_x\mathcal L(x,u)$ is concave on its finite domain. Must $\mathcal L$ be convex in $x$ for this argument?`,
    String.raw`若固定任意 $x$ 后，$\mathcal L(x,u)$ 关于乘子 $u$ 是仿射函数，证明 $q(u)=\inf_x\mathcal L(x,u)$ 在其取有限值的区域上为凹函数。此证明需要 $\mathcal L$ 关于 $x$ 凸吗？`,
    null,
    null,
    String.raw`取 $q(u),q(v)$ 有限的两点与 $0\le t\le1$。固定任意 $x$ 后有
$$\begin{aligned}
\mathcal L(x,tu+(1-t)v)&=t\mathcal L(x,u)+(1-t)\mathcal L(x,v)\\
&\ge t q(u)+(1-t)q(v).
\end{aligned}$$
右端与 $x$ 无关，对左端取下确界就得到凹性不等式，且该下确界有有限下界。全程只用了关于乘子的仿射性，对 $x$ 无需凸性。

若目标凸、等式仿射且 $c_i\ge0$ 中的 $c_i$ 凹，则给定可行乘子时拉格朗日函数也关于 $x$ 凸。若找到满足 KKT 条件的三元组，驻点条件保证内层全局最小化，互补松弛和原始可行性给出 $q(\lambda_*,\mu_*)=f(x_*)$，由弱对偶知两侧均最优。`,
    String.raw`Take $u,v$ with finite dual values and $0\le t\le1$. For every $x$,
$$\begin{aligned}
\mathcal L(x,tu+(1-t)v)&=t\mathcal L(x,u)+(1-t)\mathcal L(x,v)\\
&\ge t q(u)+(1-t)q(v).
\end{aligned}$$
The right side is independent of $x$. Taking the infimum on the left gives a finite lower bound and precisely the concavity inequality. Only affinity in the multipliers was used. Convexity in $x$ is unnecessary.

If the objective is convex, equalities are affine and $c_i$ in $c_i\ge0$ are concave, the Lagrangian is convex in $x$ for feasible multipliers. At a KKT triple, stationarity gives a global inner minimum. Complementary slackness and primal feasibility then give $q(\lambda_*,\mu_*)=f(x_*)$, so weak duality proves optimality on both sides.`
  ],
  ["3.5", "proof", 2, 5,
    String.raw`Let $A\in\mathbb R^{m\times n}$ have rank $m$ and let $0\ne b\in\mathbb R^n$. Set $P=I-A^\top(AA^\top)^{-1}A$ and assume $b^\top Pb>0$. Consider
$$\min_x b^\top x\quad\text{subject to}\quad Ax=0,\quad x^\top x\le1.$$
(a) Formulate the Lagrange dual. (b) Solve the dual and recover a primal optimal solution.`,
    String.raw`设 $A\in\mathbb R^{m\times n}$ 的秩为 $m$，$0\ne b\in\mathbb R^n$。令 $P=I-A^\top(AA^\top)^{-1}A$，且 $b^\top Pb>0$。考虑
$$\min_x b^\top x\qquad Ax=0,\quad x^\top x\le1.$$
(a) 写出拉格朗日对偶问题。(b) 求解对偶问题，再求出原问题的一个最优解。`,
    null,
    null,
    String.raw`(a) 取 $\lambda\in\mathbb R^m,\ \mu\ge0$，记 $r=b-A^\top\lambda$。则
$$\mathcal L=b^\top x-\lambda^\top Ax-\mu(1-x^\top x)=\mu\|x\|^2+r^\top x-\mu.$$
直接相乘知 $P=P^\top=P^2,\ PA^\top=0$。所以 $Pr=Pb$，且 $s=\|Pb\|=\sqrt{b^\top Pb}>0$，即 $r\ne0$。若 $\mu=0$，令 $x=-tr$ 且 $t\to\infty$，下确界为 $-\infty$。若 $\mu>0$，配方得
$$\mathcal L=\mu\left\|x+\frac r{2\mu}\right\|^2-\frac{\|r\|^2}{4\mu}-\mu.$$
故对偶为 $\max_{\lambda\in\mathbb R^m,\ \mu>0}\{-\|b-A^\top\lambda\|^2/(4\mu)-\mu\}$。

(b) 固定 $\mu$，最小化残差平方。令梯度 $2A(A^\top\lambda-b)=0$，由 $AA^\top\succ0$ 得唯一解 $\lambda^*=(AA^\top)^{-1}Ab$，此时 $r=Pb$。剩下的对偶目标为
$$-\frac{s^2}{4\mu}-\mu=-s-\frac{(2\mu-s)^2}{4\mu}\le-s.$$
在 $\mu^*=s/2$ 取等。由配方得到 $x^*=-Pb/s$。因 $AP=0$ 且 $\|x^*\|=1$，它原始可行。又 $b^\top x^*=-s$ 等于对偶下界，故最优。`,
    String.raw`(a) With $\lambda\in\mathbb R^m,\ \mu\ge0$, put $r=b-A^\top\lambda$. Then
$$\mathcal L=b^\top x-\lambda^\top Ax-\mu(1-x^\top x)=\mu\|x\|^2+r^\top x-\mu.$$
Multiplication gives $P=P^\top=P^2$ and $PA^\top=0$. Thus $Pr=Pb$ with $s=\|Pb\|=\sqrt{b^\top Pb}>0$, so $r\ne0$. At $\mu=0$, taking $x=-tr$ and $t\to\infty$ gives infimum $-\infty$. For $\mu>0$ complete the square,
$$\mathcal L=\mu\left\|x+\frac r{2\mu}\right\|^2-\frac{\|r\|^2}{4\mu}-\mu.$$
The dual is $\max_{\lambda\in\mathbb R^m,\ \mu>0}\{-\|b-A^\top\lambda\|^2/(4\mu)-\mu\}$.

(b) For fixed $\mu$ minimize the squared residual. Setting $2A(A^\top\lambda-b)=0$ gives the unique minimizer $\lambda^*=(AA^\top)^{-1}Ab$ since $AA^\top\succ0$. Then $r=Pb$ and the dual objective becomes
$$-\frac{s^2}{4\mu}-\mu=-s-\frac{(2\mu-s)^2}{4\mu}\le-s.$$
Equality holds at $\mu^*=s/2$. The completed square gives $x^*=-Pb/s$. Since $AP=0$ and $\|x^*\|=1$, this point is feasible. Its objective $b^\top x^*=-s$ attains the dual lower bound, proving optimality.`
  ],
  ["3.6", "concept", 1, 0,
    String.raw`A quadratic penalty replaces the constraint $x=1$ in $\min x^2/2$ by adding $\rho(x-1)^2/2$, $\rho>0$. Which conclusion follows?`,
    String.raw`为了在 $x=1$ 下最小化 $x^2/2$，用增加 $\rho(x-1)^2/2$ 的二次惩罚代替约束，其中 $\rho>0$。可以推出哪一项？`,
    [[String.raw`Every $\rho>0$ enforces $x=1$ exactly.`, String.raw`任意 $\rho>0$ 都能使解恰好满足 $x=1$。`], [String.raw`The minimizer equals $1$ once $\rho\ge1$.`, String.raw`只要 $\rho\ge1$，最小点就为 $1$。`], [String.raw`The minimizer tends to zero as $\rho\to\infty$.`, String.raw`当 $\rho\to\infty$ 时，最小点趋于零。`], [String.raw`The minimizer is below $1$ for every finite $\rho$ and tends to $1$ as $\rho\to\infty$.`, String.raw`对任意有限 $\rho$，最小点都小于 $1$，且当 $\rho\to\infty$ 时趋于 $1$。`]],
    3,
    String.raw`对带惩罚的函数求导，得 $x+\rho(x-1)$。二阶导数 $1+\rho>0$，故令一阶导数为零得到唯一最小点 $x=\rho/(1+\rho)$。误差 $1-x=1/(1+\rho)$ 在有限 $\rho$ 下始终为正，随 $\rho$ 增大趋于零。`,
    String.raw`The derivative of the penalized objective is $x+\rho(x-1)$ and its second derivative is $1+\rho>0$. Solving the stationarity equation gives the unique minimizer $x=\rho/(1+\rho)$. Its violation $1-x=1/(1+\rho)$ is positive for every finite penalty and vanishes in the limit.`
  ],
  ["3.6", "calc", 1, 0,
    String.raw`Use $\mathcal L_\rho=f(x)-\lambda h(x)+\rho h(x)^2/2$ with $f(x)=x^2/2$, $h(x)=x-1$, $\rho=1$ and $\lambda_0=0$. Each iteration minimizes in $x$ and then updates the multiplier. What is $(x_1,\lambda_1,x_2)$?`,
    String.raw`设 $\mathcal L_\rho=f(x)-\lambda h(x)+\rho h(x)^2/2$，其中 $f(x)=x^2/2$，$h(x)=x-1$，$\rho=1$，$\lambda_0=0$。每轮先对 $x$ 极小化，再更新乘子。求 $(x_1,\lambda_1,x_2)$。`,
    [[String.raw`$(1/2,-1/2,1/4)$`, String.raw`$(1/2,-1/2,1/4)$`], [String.raw`$(1/2,1/2,3/4)$`, String.raw`$(1/2,1/2,3/4)$`], [String.raw`$(1/2,0,1/2)$`, String.raw`$(1/2,0,1/2)$`], [String.raw`$(1,0,1)$`, String.raw`$(1,0,1)$`]],
    1,
    String.raw`对 $x$ 求导为 $f'(x)-h'(x)(\lambda-\rho h(x))$。根据乘子项的负号，取 $\lambda_{k+1}=\lambda_k-\rho h(x_{k+1})$。本题的驻点方程是 $2x_{k+1}=1+\lambda_k$。所以 $x_1=1/2$，$\lambda_1=0-(1/2-1)=1/2$，再代入得 $x_2=3/4$。`,
    String.raw`The derivative in $x$ is $f'(x)-h'(x)(\lambda-\rho h(x))$. The minus sign in the multiplier term gives $\lambda_{k+1}=\lambda_k-\rho h(x_{k+1})$. Here stationarity reads $2x_{k+1}=1+\lambda_k$. Thus $x_1=1/2$, $\lambda_1=0-(1/2-1)=1/2$, and $x_2=3/4$.`
  ],
  ["3.6", "calc", 2, 0,
    String.raw`Use scaled ADMM for $\min (2x-5)^2/2+2|z|$ with $x-z=0$. Complete the square using $(\rho/2)(x-z+u)^2$. For $\rho=2,\ z_0=2,\ u_0=1$, find $(x_1,z_1,u_1)$ after updating $x,z,u$ in order.`,
    String.raw`用缩放形式的交替方向乘子法求解 $x-z=0$ 下的 $\min (2x-5)^2/2+2|z|$。配方后使用惩罚项 $(\rho/2)(x-z+u)^2$。给定 $\rho=2,\ z_0=2,\ u_0=1$，依次更新 $x,z,u$ 后，求 $(x_1,z_1,u_1)$。`,
    [[String.raw`$(2,1,2)$`, String.raw`$(2,1,2)$`], [String.raw`$(8/3,8/3,1)$`, String.raw`$(8/3,8/3,1)$`], [String.raw`$(2,2,1)$`, String.raw`$(2,2,1)$`], [String.raw`$(2,3,0)$`, String.raw`$(2,3,0)$`]],
    2,
    String.raw`第一步令 $2(2x-5)+2(x-z_0+u_0)=0$，得到 $6x=12$，即 $x_1=2$。第二步用新值 $x_1$，对 $s=x_1+u_0=3$ 做软阈值，阈值为 $2/\rho=1$，故 $z_1=3-1=2$。最后把残差加到 $u_0$ 上，$u_1=u_0+x_1-z_1=1$。`,
    String.raw`First set $2(2x-5)+2(x-z_0+u_0)=0$. This gives $6x=12$, so $x_1=2$. The next step uses the new $x_1$. Soft-threshold $s=x_1+u_0=3$ at $2/\rho=1$ to obtain $z_1=3-1=2$. Finally add the residual, giving $u_1=u_0+x_1-z_1=1$.`
  ],
  ["3.6", "proof", 2, 0,
    String.raw`Split $\min_x\|Ax-b\|^2/2+\alpha\|x\|_1$ by setting $x=z$. With multiplier term $-\lambda^\top(x-z)$, $\rho,\alpha>0$ and $u=-\lambda/\rho$, derive the scaled ADMM updates. Explain why the $x$ step is unique even for rank-deficient $A$ and derive all three branches of the $z$ step.`,
    String.raw`通过引入 $x=z$ 拆分 $\min_x\|Ax-b\|^2/2+\alpha\|x\|_1$。取乘子项 $-\lambda^\top(x-z)$、$\rho,\alpha>0$ 和 $u=-\lambda/\rho$。推导缩放形式的交替方向乘子法。解释为何 $A$ 秩亏时 $x$ 步仍有唯一解，并推导 $z$ 步的三个分支。`,
    null,
    null,
    String.raw`把绝对值项改写成 $\alpha\|z\|_1$。乘子项和二次惩罚合并成 $\rho(\|x-z+u\|^2-\|u\|^2)/2$。固定 $z,u$，对 $x$ 求导并令其为零，
$$(A^\top A+\rho I)x^+=A^\top b+\rho(z-u).$$
任意 $v\ne0$ 对应的二次型为 $\|Av\|^2+\rho\|v\|^2>0$，故系数矩阵正定，解唯一。

固定 $x^+,u$，除以 $\rho$ 后各坐标独立。令 $s=(x^++u)_j,\ \tau=\alpha/\rho$，最小化 $(w-s)^2/2+\tau|w|$。若 $w>0$，由 $w-s+\tau=0$ 得 $w=s-\tau$，要求 $s>\tau$。若 $w<0$，由 $w-s-\tau=0$ 得 $w=s+\tau$，要求 $s<-\tau$。若 $|s|\le\tau$，零点处左导数 $-s-\tau\le0$，右导数 $-s+\tau\ge0$，故最小点为零。以该最小点作为 $z_j^+$，再用 $u^+=u+x^+-z^+$ 更新。`,
    String.raw`Write the penalty as $\alpha\|z\|_1$. Completing the square combines the multiplier and quadratic terms into $\rho(\|x-z+u\|^2-\|u\|^2)/2$. Fix $z,u$ and set the derivative in $x$ to zero,
$$(A^\top A+\rho I)x^+=A^\top b+\rho(z-u).$$
For $v\ne0$ the quadratic form is $\|Av\|^2+\rho\|v\|^2>0$, so the matrix is positive definite and the solution is unique.

With $x^+,u$ fixed, divide by $\rho$ and separate coordinates. For $s=(x^++u)_j,\ \tau=\alpha/\rho$, minimize $(w-s)^2/2+\tau|w|$. On $w>0$, solving $w-s+\tau=0$ gives $s-\tau$ when $s>\tau$. On $w<0$, solving $w-s-\tau=0$ gives $s+\tau$ when $s<-\tau$. If $|s|\le\tau$, the left and right derivatives at zero satisfy $-s-\tau\le0\le-s+\tau$, so zero minimizes the convex objective. Set $z_j^+$ to this minimizer and update $u^+=u+x^+-z^+$.`
  ],
  ["3.7", "concept", 1, 0,
    String.raw`For $y\in\{-1,1\}$ and $z=yx^\top\theta$, which matrix is the Hessian of $\ell(\theta)=\ln(1+e^{-z})$ with respect to $\theta$?`,
    String.raw`设 $y\in\{-1,1\}$，$z=yx^\top\theta$。$\ell(\theta)=\ln(1+e^{-z})$ 关于 $\theta$ 的海森矩阵是哪一个？`,
    [[String.raw`$-\dfrac{1}{1+e^z}xx^\top$`, String.raw`$-\dfrac{1}{1+e^z}xx^\top$`], [String.raw`$\dfrac{e^z}{(1+e^z)^2}xx^\top$`, String.raw`$\dfrac{e^z}{(1+e^z)^2}xx^\top$`], [String.raw`$\dfrac{ye^z}{(1+e^z)^2}xx^\top$`, String.raw`$\dfrac{ye^z}{(1+e^z)^2}xx^\top$`], [String.raw`$e^{-z}xx^\top$`, String.raw`$e^{-z}xx^\top$`]],
    1,
    String.raw`先对 $z$ 求导，得到一阶导数 $-1/(1+e^z)$ 和二阶导数 $e^z/(1+e^z)^2$。因为 $z$ 是线性函数，海森矩阵只需将二阶导数乘以 $(yx)(yx)^\top=xx^\top$。系数非负，故每项凸，样本平均损失也凸。`,
    String.raw`Differentiating in $z$ gives $-1/(1+e^z)$ and then $e^z/(1+e^z)^2$. Since $z$ is linear, multiply this second derivative by $(yx)(yx)^\top=xx^\top$ to obtain the Hessian. The result is positive semidefinite, so each loss and its sample average are convex.`
  ],
  ["3.7", "calc", 1, 0,
    String.raw`For $F(\theta)=\|X\theta-y\|^2/(2n)$ with $X=\operatorname{diag}(3,4)$, $n=2$ and $y=(1,1)^\top$, which Euclidean unit direction gives the largest first-order decrease at $\theta=0$?`,
    String.raw`令 $F(\theta)=\|X\theta-y\|^2/(2n)$，其中 $X=\operatorname{diag}(3,4)$，$n=2$，$y=(1,1)^\top$。在 $\theta=0$ 处，哪个欧氏单位方向的一阶下降量最大？`,
    [[String.raw`$(-3,-4)^\top/5$`, String.raw`$(-3,-4)^\top/5$`], [String.raw`$(1,1)^\top/\sqrt2$`, String.raw`$(1,1)^\top/\sqrt2$`], [String.raw`$(4,3)^\top/5$`, String.raw`$(4,3)^\top/5$`], [String.raw`$(3,4)^\top/5$`, String.raw`$(3,4)^\top/5$`]],
    3,
    String.raw`求导得到 $\nabla F=X^\top(X\theta-y)/n$，海森矩阵为 $X^\top X/n$。原点梯度 $g=(-3,-4)^\top/2$。单位方向 $u$ 上有 $g^\top u\ge-\|g\|$，当 $u=-g/\|g\|=(3,4)^\top/5$ 时取等，此时方向导数最小。`,
    String.raw`Differentiation gives $\nabla F=X^\top(X\theta-y)/n$ and Hessian $X^\top X/n$. At the origin $g=(-3,-4)^\top/2$. For any unit $u$, Cauchy–Schwarz gives $g^\top u\ge-\|g\|$. The smallest directional derivative is attained at $u=-g/\|g\|=(3,4)^\top/5$.`
  ],
  ["3.7", "proof", 2, 0,
    String.raw`Assume $\nabla F$ is $L$-Lipschitz, $L>0$, and $F\ge F_{\inf}$. For $g_t=\nabla F(\theta_t)$ and $\theta_{t+1}=\theta_t-\eta g_t$, derive a one-step upper bound on the loss by integration. Find an interval of step sizes guaranteeing strict descent when $g_t\ne0$. At $\eta=1/L$ bound $\min_{0\le t<T}\|g_t\|^2$. Does this imply global optimality?`,
    String.raw`假设 $\nabla F$ 满足常数为 $L>0$ 的利普希茨条件，且 $F\ge F_{\inf}$。记 $g_t=\nabla F(\theta_t)$，$\theta_{t+1}=\theta_t-\eta g_t$。用积分推导一步损失上界，给出当 $g_t\ne0$ 时保证严格下降的步长区间。取 $\eta=1/L$ 时，估计 $\min_{0\le t<T}\|g_t\|^2$ 的上界。能据此推出全局最优吗？`,
    null,
    null,
    String.raw`沿线段积分，把起点的线性项单独提出。由柯西不等式和梯度光滑性，
$$\begin{aligned}
&F(\theta+s)-F(\theta)-\nabla F(\theta)^\top s\\
&=\int_0^1 [\nabla F(\theta+us)-\nabla F(\theta)]^\top s\,du\\
&\le \int_0^1 Lu\|s\|^2\,du=L\|s\|^2/2.
\end{aligned}$$
取 $s=-\eta g_t$，记 $F_t=F(\theta_t)$，得到 $F_{t+1}\le F_t-\eta(1-L\eta/2)\|g_t\|^2$。故 $0<\eta<2/L$ 时在非驻点严格下降。下降系数在 $\eta=1/L$ 处最大。此时累加 $T$ 步得 $\sum_{t=0}^{T-1}\|g_t\|^2\le2L(F_0-F_T)$。最小值不超过平均值，因此
$$\min_{t<T}\|g_t\|^2\le 2L(F_0-F_{\inf})/T.$$
该结论只保证曾遇到小梯度，非凸情形的鞍点也可有零梯度。`,
    String.raw`Integrate along the segment and subtract the linear term at its start. Cauchy–Schwarz and smoothness imply
$$\begin{aligned}
&F(\theta+s)-F(\theta)-\nabla F(\theta)^\top s\\
&=\int_0^1[\nabla F(\theta+us)-\nabla F(\theta)]^\top s\,du\\
&\le\int_0^1 Lu\|s\|^2\,du=L\|s\|^2/2.
\end{aligned}$$
Set $s=-\eta g_t$ and write $F_t=F(\theta_t)$. Then $F_{t+1}\le F_t-\eta(1-L\eta/2)\|g_t\|^2$, giving strict descent for $0<\eta<2/L$ at nonstationary points. The decrease coefficient is largest at $\eta=1/L$. Summing then gives $\sum_{t=0}^{T-1}\|g_t\|^2\le2L(F_0-F_T)$. The minimum is at most the average, so
$$\min_{t<T}\|g_t\|^2\le 2L(F_0-F_{\inf})/T.$$
This guarantees a small gradient among the iterates. A nonconvex saddle can also have zero gradient, so global optimality does not follow.`
  ],
  ["3.7", "proof", 2, 0,
    String.raw`Suppose $F$ is convex and $L$-smooth and attains its minimum $F_*$ at $\theta_*$. Use the descent bound $F_{t+1}\le F_t-\eta\|g_t\|^2/2$ for gradient descent with $\eta=1/L$, where $F_t=F(\theta_t)$ and $g_t=\nabla F(\theta_t)$. Prove $F_T-F_*\le L\|\theta_0-\theta_*\|^2/(2T)$.`,
    String.raw`设 $F$ 凸且 $L$ 光滑，在 $\theta_*$ 处达到最小值 $F_*$。梯度下降的步长为 $\eta=1/L$，记 $F_t=F(\theta_t)$、$g_t=\nabla F(\theta_t)$。利用下降界 $F_{t+1}\le F_t-\eta\|g_t\|^2/2$，证明 $F_T-F_*\le L\|\theta_0-\theta_*\|^2/(2T)$。`,
    null,
    null,
    String.raw`记 $e_t=\theta_t-\theta_*$。凸性给出 $F_t-F_*\le g_t^\top e_t$。代入下降界，利用 $e_{t+1}=e_t-\eta g_t$ 展开平方，
$$F_{t+1}-F_*\le g_t^\top e_t-\frac{\eta}{2}\|g_t\|^2=\frac{\|e_t\|^2-\|e_{t+1}\|^2}{2\eta}.$$
从 $t=0$ 到 $T-1$ 累加，右边中间项抵消。由于函数值不增，左边至少为 $T(F_T-F_*)$。舍去右侧的非正项，再除以 $T$ 并代入 $\eta=1/L$ 即得所求。`,
    String.raw`Let $e_t=\theta_t-\theta_*$. Convexity gives $F_t-F_*\le g_t^\top e_t$. Substitute this into the descent bound and expand the square of $e_{t+1}=e_t-\eta g_t$ to get
$$F_{t+1}-F_*\le g_t^\top e_t-\frac{\eta}{2}\|g_t\|^2=\frac{\|e_t\|^2-\|e_{t+1}\|^2}{2\eta}.$$
Sum from $t=0$ to $T-1$. The right side telescopes. Since the losses are nonincreasing, the sum on the left is at least $T(F_T-F_*)$. Drop the nonpositive final term, divide by $T$ and use $\eta=1/L$.`
  ],
  ["3.7", "calc", 2, 0,
    String.raw`Let $2I\preceq\nabla^2 F\preceq8I$ everywhere, with initial objective gap $16$. With step size $1/8$, what upper bound on the gap after two steps follows from the standard strongly convex factor $1-\mu/L$?`,
    String.raw`设处处有 $2I\preceq\nabla^2 F\preceq8I$，初始目标函数值与最优值之差为 $16$。采用步长 $1/8$，利用强凸情形的标准因子 $1-\mu/L$，两步后的目标误差上界是多少？`,
    [[String.raw`$9$`, String.raw`$9$`], [String.raw`$4$`, String.raw`$4$`], [String.raw`$12$`, String.raw`$12$`], [String.raw`$1$`, String.raw`$1$`]],
    0,
    String.raw`海森矩阵界给出强凸参数 $\mu=2$ 与光滑常数 $L=8$。令 $g=\nabla F(\theta)$，对强凸下界 $F(\theta)+g^\top s+\mu\|s\|^2/2$ 关于 $s$ 配方，最小值为 $F(\theta)-\|g\|^2/(2\mu)$，不超过 $F_*$。所以 $\|g\|^2\ge2\mu(F(\theta)-F_*)$。每步下降至少 $\|g\|^2/(2L)$，故两步后误差至多 $16(1-2/8)^2=9$。`,
    String.raw`The Hessian bounds give strong convexity $\mu=2$ and smoothness $L=8$. With $g=\nabla F(\theta)$, minimize the strong convexity lower model $F(\theta)+g^\top s+\mu\|s\|^2/2$ by completing the square. Its minimum $F(\theta)-\|g\|^2/(2\mu)$ is at most $F_*$. Thus $\|g\|^2\ge2\mu(F(\theta)-F_*)$. Each step decreases the loss by at least $\|g\|^2/(2L)$, so the gap is at most $16(1-2/8)^2=9$ after two steps.`
  ],
  ["3.7", "concept", 1, 0,
    String.raw`A positive error sequence obeys $a_{t+1}=a_t^{3/2}$ with $0<a_0<1$. Which classification is most precise?`,
    String.raw`正误差序列满足 $a_{t+1}=a_t^{3/2}$，其中 $0<a_0<1$。下列哪种分类最准确？`,
    [[String.raw`Sublinear convergence`, String.raw`次线性收敛`], [String.raw`Linear convergence with a positive limiting ratio`, String.raw`相邻误差之比趋于正数的线性收敛`], [String.raw`Superlinear convergence with order below two`, String.raw`阶数低于二的超线性收敛`], [String.raw`Quadratic convergence`, String.raw`二次收敛`]],
    2,
    String.raw`迭代可得 $a_t=a_0^{(3/2)^t}\to0$。相邻误差之比为 $\sqrt{a_t}\to0$，符合超线性收敛。再看 $a_{t+1}/a_t^2=1/\sqrt{a_t}\to\infty$，所以没有固定常数 $C$ 能使 $a_{t+1}\le C a_t^2$ 最终成立。`,
    String.raw`Iteration gives $a_t=a_0^{(3/2)^t}\to0$. The ratio $a_{t+1}/a_t=\sqrt{a_t}$ tends to zero, proving superlinear convergence. But $a_{t+1}/a_t^2=1/\sqrt{a_t}\to\infty$, so no fixed $C$ eventually bounds $a_{t+1}$ by $C a_t^2$.`
  ],
  ["3.8", "concept", 1, 0,
    String.raw`For $F(\theta)=\theta^\top H\theta/2$ with $H=\operatorname{diag}(0,2,4)$, gradient descent starts at $(1,1,1)^\top$ and uses $\eta=1/2$. What happens?`,
    String.raw`设 $F(\theta)=\theta^\top H\theta/2$，$H=\operatorname{diag}(0,2,4)$。梯度下降从 $(1,1,1)^\top$ 出发，取 $\eta=1/2$。迭代会怎样？`,
    [[String.raw`All coordinates tend to zero.`, String.raw`三个坐标都趋于零。`], [String.raw`The first coordinate stays at $1$, the second becomes zero and the third alternates between $1$ and $-1$.`, String.raw`第一坐标保持为 $1$，第二坐标变成零，第三坐标在 $1$ 与 $-1$ 之间交替。`], [String.raw`The iterates converge to $(1,0,0)^\top$.`, String.raw`迭代收敛到 $(1,0,0)^\top$。`], [String.raw`The third coordinate grows without bound in magnitude.`, String.raw`第三坐标的绝对值无限增大。`]],
    1,
    String.raw`更新矩阵 $I-\eta H$ 的对角元为 $1,0,-1$。第一坐标对应零特征值，梯度沿此方向为零。第二坐标一步变成零。第三坐标对应 $\eta=2/\lambda_{\max}$ 的临界步长，每次变号但绝对值不变，故整个向量不收敛。`,
    String.raw`The diagonal of $I-\eta H$ is $(1,0,-1)$. The zero eigenvalue leaves the first coordinate unchanged. The second vanishes after one step. On the third coordinate $\eta=2/\lambda_{\max}$ flips the sign while preserving the magnitude, preventing convergence of the whole vector.`
  ],
  ["3.8", "calc", 1, 0,
    String.raw`For a convex quadratic with $H\theta_*=b$, start gradient descent at zero. Along a unit eigenvector $u$ with $\eta\lambda=0.1$ and $u^\top\theta_*=10$, what is $u^\top\theta_2$?`,
    String.raw`对满足 $H\theta_*=b$ 的凸二次目标，从零向量开始梯度下降。设单位特征向量 $u$ 所对应的 $\eta\lambda=0.1$ 且 $u^\top\theta_*=10$，求 $u^\top\theta_2$。`,
    [[String.raw`$8.1$`, String.raw`$8.1$`], [String.raw`$9$`, String.raw`$9$`], [String.raw`$2$`, String.raw`$2$`], [String.raw`$1.9$`, String.raw`$1.9$`]],
    3,
    String.raw`将更新式减去最优解，得 $e_{t+1}=(I-\eta H)e_t$。该方向的初始误差为 $-10$，两步后为 $-10(0.9)^2=-8.1$，所以系数为 $10-8.1=1.9$。一般形式为 $[1-(1-\eta\lambda)^t]u^\top\theta_*$。当 $t\eta\lambda$ 很小时，括号近似为 $t\eta\lambda$，因此提前停止会抑制小特征值方向的系数。`,
    String.raw`Subtracting the minimizer gives $e_{t+1}=(I-\eta H)e_t$. The projected error starts at $-10$ and becomes $-10(0.9)^2=-8.1$. The coefficient is $10-8.1=1.9$. In general the coefficient is $[1-(1-\eta\lambda)^t]u^\top\theta_*$. When $t\eta\lambda$ is small the bracket is approximately $t\eta\lambda$, explaining why early stopping suppresses small-eigenvalue directions.`
  ],
  ["3.8", "proof", 2, 6,
    String.raw`In weighted least squares each $(x_i,y_i)\in\mathbb R^d\times\mathbb R$ has weight $w_i>0$. Consider
$$\min_{\theta\in\mathbb R^d} F(\theta)=\frac12\sum_{i=1}^n w_i(y_i-\theta^\top x_i)^2.$$
(a) Write the objective in matrix form with $W=\operatorname{diag}(w_1,\ldots,w_n)$. (b) Derive the closed-form solution $\theta_*$. (c) Compute the gradient and Hessian. (d) For gradient descent with fixed step size $\eta$, give the convergence condition in terms of the weights and data matrix $X$. (e) When is weighted least squares preferable to ordinary least squares? Give a practical example.`,
    String.raw`在加权最小二乘中，每个数据点 $(x_i,y_i)\in\mathbb R^d\times\mathbb R$ 有权重 $w_i>0$。考虑
$$\min_{\theta\in\mathbb R^d} F(\theta)=\frac12\sum_{i=1}^n w_i(y_i-\theta^\top x_i)^2.$$
(a) 用 $W=\operatorname{diag}(w_1,\ldots,w_n)$ 写出目标的矩阵形式。(b) 推导闭式解 $\theta_*$。(c) 计算梯度和海森矩阵。(d) 对固定步长为 $\eta$ 的梯度下降，用权重和数据矩阵 $X$ 表示步长收敛条件。(e) 何时更适合使用加权最小二乘而非普通最小二乘？给出实际例子。`,
    null,
    null,
    String.raw`(a) 令 $X$ 的第 $i$ 行为 $x_i^\top$，$y=(y_1,\ldots,y_n)^\top$，$r=X\theta-y$。则 $F=r^\top Wr/2$。

(b) 与 (c) 一并推导。由 $dr=X\,d\theta$ 及 $W^\top=W$，
$$dF=\tfrac12(dr)^\top Wr+\tfrac12r^\top W\,dr=r^\top WX\,d\theta.$$
读出 $\nabla F=X^\top W(X\theta-y)$，再求导得 $H=X^\top WX$。因 $v^\top Hv=\sum_iw_i(x_i^\top v)^2\ge0$，正规方程 $H\theta=X^\top Wy$ 的解都全局最优。若 $X$ 满列秩，$H$ 正定，唯一解为
$$\theta_*=(X^\top WX)^{-1}X^\top Wy.$$
若列相关，由平方和可知 $\ker H=\ker X$，而 $X^\top Wy$ 与该核正交，故在 $H$ 的像中。可取伪逆解 $H^\dagger X^\top Wy$，加上任一核向量仍是解。

(d) 误差满足 $e_{t+1}=(I-\eta H)e_t$。正特征值方向需要 $|1-\eta\lambda|<1$，零特征值方向保持不变。若 $H\ne0$，从任意初值收敛到某个最小点的条件为
$$0<\eta<2/\lambda_{\max}(X^\top WX).$$
若 $H=0$，则 $X=0$，目标为常数。

(e) 对独立且噪声方差不同的观测，可取 $w_i=1/\sigma_i^2$。例如两台传感器测同一物理量，标准差分别为 $1,2$，则所赋权重之比为 $4:1$，使较可靠的读数有更大影响。`,
    String.raw`(a) Let row $i$ of $X$ be $x_i^\top$, $y=(y_1,\ldots,y_n)^\top$ and $r=X\theta-y$. Then $F=r^\top Wr/2$.

(b) and (c) follow together. With $dr=X\,d\theta$ and $W^\top=W$,
$$dF=\tfrac12(dr)^\top Wr+\tfrac12r^\top W\,dr=r^\top WX\,d\theta.$$
Hence $\nabla F=X^\top W(X\theta-y)$ and $H=\nabla^2 F=X^\top WX$. Since $v^\top Hv=\sum_iw_i(x_i^\top v)^2\ge0$, every solution of $H\theta=X^\top Wy$ is a global minimizer. For full column rank, $H$ is positive definite and the unique solution is
$$\theta_*=(X^\top WX)^{-1}X^\top Wy.$$
Otherwise the sum of squares gives $\ker H=\ker X$. The right side $X^\top Wy$ is orthogonal to that kernel and hence belongs to the range of $H$. One solution is $H^\dagger X^\top Wy$, and adding any vector in the kernel gives another minimizer.

(d) The error follows $e_{t+1}=(I-\eta H)e_t$. Each positive eigenvalue requires $|1-\eta\lambda|<1$ and null components are preserved. For $H\ne0$, convergence to a minimizer from every starting point requires and is guaranteed by
$$0<\eta<2/\lambda_{\max}(X^\top WX).$$
If $H=0$, then $X=0$ and the objective is constant.

(e) For independent measurements with unequal noise variances, use $w_i=1/\sigma_i^2$. If two sensors measuring the same quantity have standard deviations $1,2$, their weights are in the ratio $4:1$, giving more influence to the more precise reading.`
  ],
  ["3.8", "proof", 2, 7,
    String.raw`Consider $f(\theta)=\theta^\top A\theta/2$ with $A=\begin{pmatrix}26&24\\24&26\end{pmatrix}$. (a) What is its condition number $\kappa$? (b) Using gradient descent with optimal step size $\eta=2/(L+\mu)$, how many iterations reduce $\|\theta_t-\theta_*\|$ to at most $10^{-6}$ times a nonzero initial error? Recall the factor $(\kappa-1)/(\kappa+1)$. (c) Design a faster optimization method for this problem and explain it in detail.`,
    String.raw`考虑 $f(\theta)=\theta^\top A\theta/2$，其中 $A=\begin{pmatrix}26&24\\24&26\end{pmatrix}$。(a) 求条件数 $\kappa$。(b) 采用最优步长 $\eta=2/(L+\mu)$ 做梯度下降，至少需要多少步才能使 $\|\theta_t-\theta_*\|$ 降至非零初始误差的 $10^{-6}$ 或以下？可使用收敛因子 $(\kappa-1)/(\kappa+1)$。(c) 为此题设计收敛更快的优化算法并详细解释。`,
    null,
    null,
    String.raw`(a) 特征方程 $(26-\lambda)^2-24^2=0$ 给出 $L=50,\mu=2$，故 $\kappa=L/\mu=25$。矩阵正定，最小点为零。

(b) $\eta=2/52=1/26$。更新矩阵 $I-\eta A$ 的特征值为 $-12/13$ 和 $12/13$，故在标准正交特征基中每个坐标的绝对值都缩小到原来的 $12/13$。距离比恰为 $(12/13)^t$。求解 $(12/13)^t\le10^{-6}$，得
$$t_{\min}=\left\lceil\frac{6\ln10}{\ln(13/12)}\right\rceil=\lceil172.6017\ldots\rceil=173.$$

(c) 牛顿步用海森矩阵求解 $\nabla^2 f(\theta)s=-\nabla f(\theta)$。本题即 $As=-A\theta$。由于 $A$ 可逆，$s=-\theta$，全步更新 $\theta+s=0$，一步即到最小点。一般还要计入每步解线性方程的成本。

最优固定步长的来源是平衡两个端点的误差因子。最坏因子为 $\max\{|1-\eta\mu|,|1-\eta L|\}$，使 $1-\eta\mu=-(1-\eta L)$ 即得 $\eta=2/(L+\mu)$。当 $\kappa$ 增大时，最坏因子 $(\kappa-1)/(\kappa+1)$ 接近 $1$。牛顿步改为最小化局部二次模型 $f+g^\top s+s^\top Hs/2$，对正定 $H$ 可令 $g+Hs=0$。若一般目标的海森矩阵不正定，牛顿方向不一定下降。`,
    String.raw`(a) The characteristic equation $(26-\lambda)^2-24^2=0$ gives $L=50,\mu=2$, hence $\kappa=L/\mu=25$. Positive definiteness gives the minimizer zero.

(b) The step is $\eta=2/52=1/26$. The eigenvalues of $I-\eta A$ are $-12/13$ and $12/13$. In an orthonormal eigenbasis both coordinates shrink in absolute value by $12/13$. The distance ratio is exactly $(12/13)^t$. Solving $(12/13)^t\le10^{-6}$ gives
$$t_{\min}=\left\lceil\frac{6\ln10}{\ln(13/12)}\right\rceil=\lceil172.6017\ldots\rceil=173.$$

(c) Newton's method solves $\nabla^2 f(\theta)s=-\nabla f(\theta)$. Here this is $As=-A\theta$. Since $A$ is invertible, $s=-\theta$ and the full step takes $\theta+s$ to zero in one iteration. In larger problems the cost of each linear solve also matters.

The optimal constant step balances the extreme error factors. The worst factor is $\max\{|1-\eta\mu|,|1-\eta L|\}$. Setting $1-\eta\mu=-(1-\eta L)$ gives $\eta=2/(L+\mu)$. As $\kappa$ grows, the factor $(\kappa-1)/(\kappa+1)$ approaches one. Newton's step minimizes the local model $f+g^\top s+s^\top Hs/2$ by solving $g+Hs=0$ when $H$ is positive definite. For general objectives with indefinite Hessians, a Newton direction can fail to decrease the loss.`
  ],
  ["3.9", "calc", 1, 0,
    String.raw`Let $z=wx$, $h=z^2$, $\hat y=vh$ and $J=(\hat y-y)^2/2$. At $x=2,w=1,v=3,y=10$, find $(\partial J/\partial v,\partial J/\partial w)$ from one forward pass.`,
    String.raw`设 $z=wx$，$h=z^2$，$\hat y=vh$，$J=(\hat y-y)^2/2$。在 $x=2,w=1,v=3,y=10$ 时，基于同一次前向计算求 $(\partial J/\partial v,\partial J/\partial w)$。`,
    [[String.raw`$(8,48)$`, String.raw`$(8,48)$`], [String.raw`$(8,24)$`, String.raw`$(8,24)$`], [String.raw`$(4,12)$`, String.raw`$(4,12)$`], [String.raw`$(-8,-48)$`, String.raw`$(-8,-48)$`]],
    0,
    String.raw`前向计算得 $z=2,h=4,\hat y=12$，残差为 $2$。反向计算先得 $\partial J/\partial v=2h=8$，$\partial J/\partial h=2v=6$。再乘以 $2z$ 得 $\partial J/\partial z=24$，最后乘以 $x$ 得 $\partial J/\partial w=48$。在求出所有梯度前保留原参数，避免混用两次前向计算。`,
    String.raw`The forward pass gives $z=2,h=4,\hat y=12$ and residual $2$. Backward, $\partial J/\partial v=2h=8$ and $\partial J/\partial h=2v=6$. Multiply by $2z$ to obtain $\partial J/\partial z=24$ and by $x$ to get $\partial J/\partial w=48$. Keep both parameters fixed until all gradients of this forward pass are available.`
  ],
  ["3.9", "concept", 1, 0,
    String.raw`Consider $z=Wh+b$, with $W\in\mathbb R^{3\times2}$, column input $h$ and scalar loss $J$ depending on $z$. Let $\delta=\nabla_z J$. Which triple gives $(\nabla_h J,\nabla_W J,\nabla_b J)$?`,
    String.raw`设 $z=Wh+b$，$W\in\mathbb R^{3\times2}$，输入 $h$ 是列向量，标量损失 $J$ 依赖于 $z$。记 $\delta=\nabla_z J$，哪个三元组等于 $(\nabla_h J,\nabla_W J,\nabla_b J)$？`,
    [[String.raw`$(W\delta,\delta h^\top,\delta)$`, String.raw`$(W\delta,\delta h^\top,\delta)$`], [String.raw`$(W^\top\delta,h\delta^\top,\delta)$`, String.raw`$(W^\top\delta,h\delta^\top,\delta)$`], [String.raw`$(W^\top\delta,\delta h^\top,\delta)$`, String.raw`$(W^\top\delta,\delta h^\top,\delta)$`], [String.raw`$(W^\top\delta,\delta h^\top,h)$`, String.raw`$(W^\top\delta,\delta h^\top,h)$`]],
    2,
    String.raw`链式法则对列梯度使用雅可比矩阵的转置，所以 $\nabla_h J=W^\top\delta$。权重 $W_{ij}$ 对 $z_i$ 的导数为 $h_j$，故损失对该权重的导数为 $\delta_i h_j$，组成 $3\times2$ 矩阵 $\delta h^\top$。最后 $\partial z_i/\partial b_j$ 是单位阵的第 $(i,j)$ 项，故偏置梯度为 $\delta$。`,
    String.raw`For column gradients the chain rule multiplies by the transposed Jacobian, giving $\nabla_h J=W^\top\delta$. Each $W_{ij}$ affects $z_i$ with derivative $h_j$, giving loss derivative $\delta_i h_j$ and the $3\times2$ matrix $\delta h^\top$. Finally the Jacobian with respect to $b$ is the identity, giving bias gradient $\delta$.`
  ],
  ["3.9", "proof", 2, 0,
    String.raw`Let $h_0=x$, $z_\ell=W_\ell h_{\ell-1}+b_\ell$, and $h_\ell=\sigma_\ell(z_\ell)$ with differentiable componentwise activations and linear output $h_M=z_M$. For $J=\|h_M-y\|^2/2$, derive the recursion for $\delta_\ell=\nabla_{z_\ell}J$. Express the weight gradient of the mean loss over a batch of $B$ examples.`,
    String.raw`设 $h_0=x$，$z_\ell=W_\ell h_{\ell-1}+b_\ell$，$h_\ell=\sigma_\ell(z_\ell)$，激活函数逐分量作用且可微，输出层为线性层 $h_M=z_M$。若 $J=\|h_M-y\|^2/2$，推导 $\delta_\ell=\nabla_{z_\ell}J$ 的递推式，并写出一批 $B$ 个样本的平均损失对权重的梯度。`,
    null,
    null,
    String.raw`输出层直接求导得 $\delta_M=h_M-y$。从第 $\ell+1$ 层反传时，$z_{\ell+1}$ 对 $h_\ell$ 的雅可比矩阵是 $W_{\ell+1}$，故 $\nabla_{h_\ell}J=W_{\ell+1}^\top\delta_{\ell+1}$。激活函数的雅可比矩阵为对角阵，相乘就是逐元素乘法，
$$\delta_\ell=(W_{\ell+1}^\top\delta_{\ell+1})\odot\sigma_\ell'(z_\ell).$$
单个样本有 $\partial J/\partial(W_\ell)_{ij}=(\delta_\ell)_i(h_{\ell-1})_j$。对平均损失利用求导的线性性，以 $s$ 表示样本编号，得到
$$\nabla_{W_\ell}\bar J=\frac1B\sum_{s=1}^B\delta_\ell^{(s)}(h_{\ell-1}^{(s)})^\top.$$
每一项都使用该样本自己的激活值与反传梯度。`,
    String.raw`Differentiating at the output gives $\delta_M=h_M-y$. The Jacobian of $z_{\ell+1}$ with respect to $h_\ell$ is $W_{\ell+1}$, so $\nabla_{h_\ell}J=W_{\ell+1}^\top\delta_{\ell+1}$. The activation Jacobian is diagonal, making its action elementwise,
$$\delta_\ell=(W_{\ell+1}^\top\delta_{\ell+1})\odot\sigma_\ell'(z_\ell).$$
For one example, $\partial J/\partial(W_\ell)_{ij}=(\delta_\ell)_i(h_{\ell-1})_j$. By linearity of differentiation, indexing examples by $s$ gives
$$\nabla_{W_\ell}\bar J=\frac1B\sum_{s=1}^B\delta_\ell^{(s)}(h_{\ell-1}^{(s)})^\top.$$
Each outer product pairs the activation and backward gradient of the same example.`
  ],
  ["3.10", "concept", 1, 0,
    String.raw`At step $t$, condition on all history before the fresh sample is drawn. For $F=n^{-1}\sum_i f_i$, let $G_t=\nabla f_i(\theta_t)$ with $i$ sampled uniformly. What does conditional unbiasedness mean?`,
    String.raw`在第 $t$ 步，对新样本抽取前的全部历史取条件。设 $F=n^{-1}\sum_i f_i$，均匀抽取下标 $i$ 并令 $G_t=\nabla f_i(\theta_t)$。条件无偏性是什么意思？`,
    [[String.raw`Every sample gradient equals the full gradient.`, String.raw`每个样本梯度都等于全梯度。`], [String.raw`Each random update decreases $F$.`, String.raw`每次随机更新都使 $F$ 下降。`], [String.raw`$\mathbb E_tG_t=\nabla F(\theta_t)$`, String.raw`$\mathbb E_tG_t=\nabla F(\theta_t)$`], [String.raw`$\mathbb E_t\|G_t\|^2=\|\nabla F(\theta_t)\|^2$ for every finite sum.`, String.raw`对任意有限和都有 $\mathbb E_t\|G_t\|^2=\|\nabla F(\theta_t)\|^2$。`]],
    2,
    String.raw`给定历史后，当前参数 $\theta_t$ 已知。对均匀下标取期望给出 $\mathbb E_tG_t=n^{-1}\sum_i\nabla f_i(\theta_t)=\nabla F(\theta_t)$。单次梯度仍可与全梯度反向。若梯度有随机波动，其二阶矩还要加上方差，因此通常大于均值的平方范数。`,
    String.raw`Conditioning on the past fixes $\theta_t$. Averaging over the uniform index gives $\mathbb E_tG_t=n^{-1}\sum_i\nabla f_i(\theta_t)=\nabla F(\theta_t)$. A single gradient may still point in the opposite direction. Its second moment includes a variance term and can exceed the squared norm of the mean.`
  ],
  ["3.10", "calc", 1, 0,
    String.raw`At a fixed point, a scalar sample gradient equals $-1$ or $5$ with equal probability. Let $G$ be the mean of three independent draws. Find $(\mathbb E G,\mathbb E G^2)$.`,
    String.raw`在固定点，单个样本的标量梯度等概率为 $-1$ 或 $5$。令 $G$ 为三次独立抽样所得梯度的平均值。求 $(\mathbb E G,\mathbb E G^2)$。`,
    [[String.raw`$(2,7)$`, String.raw`$(2,7)$`], [String.raw`$(2,3)$`, String.raw`$(2,3)$`], [String.raw`$(2,13)$`, String.raw`$(2,13)$`], [String.raw`$(6,45)$`, String.raw`$(6,45)$`]],
    0,
    String.raw`单个梯度的均值为 $(-1+5)/2=2$，偏差为 $\pm3$，故方差为 $9$。三个独立梯度取平均后，均值仍为 $2$，方差变为 $3\times9/3^2=3$。所以 $\mathbb E G^2=(\mathbb E G)^2+\operatorname{Var}(G)=4+3=7$。`,
    String.raw`One gradient has mean $(-1+5)/2=2$, deviations $\pm3$ and variance $9$. Averaging three independent draws preserves the mean and gives variance $3\times9/3^2=3$. Thus $\mathbb E G^2=(\mathbb E G)^2+\operatorname{Var}(G)=4+3=7$.`
  ],
  ["3.10", "proof", 2, 8,
    String.raw`Consider mini-batch SGD with batch size $B$ for the $L$-smooth finite sum $F(\theta)=n^{-1}\sum_{i=1}^n f_i(\theta)$. Assume independent uniform sampling with replacement and $\mathbb E_i\|\nabla f_i(\theta)-\nabla F(\theta)\|^2\le\sigma^2$. With $g_t=\nabla F(\theta_t)$, $F_t=F(\theta_t)$, recall
$$\mathbb E_t F_{t+1}\le F_t-(\eta-L\eta^2/2)\|g_t\|^2+L\eta^2\sigma^2/2.$$
(a) What happens as $t\to\infty$ with constant step size $\eta$? Must SGD converge to $\theta_*$? (b) Why does increasing $B$ reduce the gradient variance? Use the averaging of independent draws.`,
    String.raw`对 $L$ 光滑的有限和 $F(\theta)=n^{-1}\sum_{i=1}^n f_i(\theta)$ 使用批量大小为 $B$ 的小批量随机梯度下降。假设独立均匀有放回抽样，且 $\mathbb E_i\|\nabla f_i(\theta)-\nabla F(\theta)\|^2\le\sigma^2$。记 $g_t=\nabla F(\theta_t)$，$F_t=F(\theta_t)$，已知
$$\mathbb E_t F_{t+1}\le F_t-(\eta-L\eta^2/2)\|g_t\|^2+L\eta^2\sigma^2/2.$$
(a) 若取固定步长 $\eta$ 并令 $t\to\infty$，会发生什么？随机梯度下降必然收敛到 $\theta_*$ 吗？(b) 为什么增大 $B$ 能降低梯度方差？请从独立抽样取平均的角度解释。`,
    null,
    null,
    String.raw`(a) 当步长稳定且接近最小点时，全梯度变小，下降项随之变小，方差项却未必消失。这只是上界，不能单凭它断定迭代一定发散或一定停在某个误差。

举例令两个等概率损失为 $f_\pm(x)=(x\mp1)^2/2$，则 $F=(x^2+1)/2$ 的最小点为 $0$。取 $B=1$、$0<\eta<2$，有 $x_{t+1}=(1-\eta)x_t\pm\eta$。若 $x_t\to0$，下一步的绝对值却趋于 $\eta$，产生矛盾。独立抽样使交叉项均值为零，故
$$\mathbb E x_{t+1}^2=(1-\eta)^2\mathbb E x_t^2+\eta^2.$$
解此等比递推，极限为 $\eta^2/[1-(1-\eta)^2]=\eta/(2-\eta)$。这说明固定步长下可能持续波动。若所有样本在最优点梯度均为零，噪声可以消失，固定步长也可能收敛。

(b) 令 $\xi_j=\nabla f_{i_j}(\theta_t)-g_t$。给定历史后各项独立且均值为零，故 $j\ne k$ 时 $\mathbb E_t(\xi_j^\top\xi_k)=0$。展开平均误差的平方得
$$\mathbb E_t\left\|\frac1B\sum_{j=1}^B\xi_j\right\|^2=\frac1{B^2}\sum_{j=1}^B\mathbb E_t\|\xi_j\|^2\le\frac{\sigma^2}{B}.$$
因此题给上界中的单样本方差界可替换为 $\sigma^2/B$。`,
    String.raw`(a) For a stable step near a minimizer, the full gradient and the predicted decrease become small while the variance term can persist. An upper bound alone cannot establish divergence or a particular limiting error.

For a counterexample take the equally likely losses $f_\pm(x)=(x\mp1)^2/2$. The mean $F=(x^2+1)/2$ is minimized at zero. With $B=1$ and $0<\eta<2$, the update is $x_{t+1}=(1-\eta)x_t\pm\eta$. If $x_t$ approached zero, the next magnitude would approach $\eta$, a contradiction. The independent sign makes the cross term vanish in expectation, so
$$\mathbb E x_{t+1}^2=(1-\eta)^2\mathbb E x_t^2+\eta^2.$$
The geometric recursion tends to $\eta^2/[1-(1-\eta)^2]=\eta/(2-\eta)$. Thus constant steps can maintain fluctuations. If all component gradients vanish at the minimizer, the noise can vanish and convergence with a constant step is possible.

(b) Write $\xi_j=\nabla f_{i_j}(\theta_t)-g_t$. Conditional on history these errors are independent and centered, so $\mathbb E_t(\xi_j^\top\xi_k)=0$ for $j\ne k$. Expanding the squared average gives
$$\mathbb E_t\left\|\frac1B\sum_{j=1}^B\xi_j\right\|^2=\frac1{B^2}\sum_{j=1}^B\mathbb E_t\|\xi_j\|^2\le\frac{\sigma^2}{B}.$$
The stated bound therefore sharpens by replacing the single-sample variance bound with $\sigma^2/B$.`
  ],
  ["3.10", "proof", 2, 0,
    String.raw`Let $F$ be $L$-smooth with $F\ge F_{\inf}$. Suppose $\theta_{t+1}=\theta_t-\eta G_t$, $\mathbb E_t G_t=g_t=\nabla F(\theta_t)$ and $\mathbb E_t\|G_t-g_t\|^2\le\sigma^2/B$. For $0<\eta\le1/L$, derive an upper bound on $T^{-1}\sum_{t=0}^{T-1}\mathbb E\|g_t\|^2$ and choose a step size giving order $T^{-1/2}$ for fixed $B$.`,
    String.raw`设 $F$ 为 $L$ 光滑函数且 $F\ge F_{\inf}$。给定 $\theta_{t+1}=\theta_t-\eta G_t$，$\mathbb E_t G_t=g_t=\nabla F(\theta_t)$，$\mathbb E_t\|G_t-g_t\|^2\le\sigma^2/B$。若 $0<\eta\le1/L$，推导 $T^{-1}\sum_{t=0}^{T-1}\mathbb E\|g_t\|^2$ 的上界，并给出一个在 $B$ 固定时使该界达到 $T^{-1/2}$ 量级的步长。`,
    null,
    null,
    String.raw`将 $G_t=g_t+(G_t-g_t)$ 的平方范数展开，交叉项条件期望为零，故 $\mathbb E_t\|G_t\|^2\le\|g_t\|^2+\sigma^2/B$。记 $F_t=F(\theta_t)$，由下降引理，
$$\begin{aligned}
\mathbb E_t F_{t+1}&\le F_t-\eta g_t^\top\mathbb E_tG_t+\tfrac{L\eta^2}{2}\mathbb E_t\|G_t\|^2\\
&\le F_t-\tfrac\eta2\|g_t\|^2+\tfrac{L\eta^2\sigma^2}{2B},
\end{aligned}$$
其中用了 $L\eta\le1$。取全期望、累加并除以 $\eta T/2$ 得
$$\frac1T\sum_{t=0}^{T-1}\mathbb E\|g_t\|^2\le\frac{2(F_0-F_{\inf})}{\eta T}+\frac{L\eta\sigma^2}{B}.$$
对预定的 $T$ 取 $\eta=1/(L\sqrt T)$，两项都按 $1/\sqrt T$ 缩小。该界控制平均期望梯度平方。`,
    String.raw`Expand the squared norm of $G_t=g_t+(G_t-g_t)$. The cross term has zero conditional mean, so $\mathbb E_t\|G_t\|^2\le\|g_t\|^2+\sigma^2/B$. Writing $F_t=F(\theta_t)$, smoothness yields
$$\begin{aligned}
\mathbb E_t F_{t+1}&\le F_t-\eta g_t^\top\mathbb E_tG_t+\tfrac{L\eta^2}{2}\mathbb E_t\|G_t\|^2\\
&\le F_t-\tfrac\eta2\|g_t\|^2+\tfrac{L\eta^2\sigma^2}{2B},
\end{aligned}$$
using $L\eta\le1$. Take total expectations, sum and divide by $\eta T/2$ to obtain
$$\frac1T\sum_{t=0}^{T-1}\mathbb E\|g_t\|^2\le\frac{2(F_0-F_{\inf})}{\eta T}+\frac{L\eta\sigma^2}{B}.$$
For a prescribed horizon $T$, setting $\eta=1/(L\sqrt T)$ makes both terms scale as $1/\sqrt T$. This bounds the average expected squared gradient.`
  ],
  ["3.11", "calc", 1, 0,
    String.raw`Suppose $\mathbb E U=7$, $\mathbb E V=3$, $\operatorname{Var}(U)=9$, $\operatorname{Var}(V)=4$ and $\operatorname{Cov}(U,V)=5$. Find the mean and variance of $Z=U-V+\mathbb E V$.`,
    String.raw`设 $\mathbb E U=7$，$\mathbb E V=3$，$\operatorname{Var}(U)=9$，$\operatorname{Var}(V)=4$，$\operatorname{Cov}(U,V)=5$。求 $Z=U-V+\mathbb E V$ 的均值和方差。`,
    [[String.raw`$(4,3)$`, String.raw`$(4,3)$`], [String.raw`$(7,13)$`, String.raw`$(7,13)$`], [String.raw`$(7,23)$`, String.raw`$(7,23)$`], [String.raw`$(7,3)$`, String.raw`$(7,3)$`]],
    3,
    String.raw`补回已知均值后，$\mathbb E Z=7-3+3=7$。常数不影响方差。将 $U-V$ 中心化后展开平方，得到 $\operatorname{Var}(Z)=9+4-2\times5=3$。这里较大的正协方差使方差从 $9$ 降至 $3$。`,
    String.raw`Adding back the known mean gives $\mathbb E Z=7-3+3=7$. A constant leaves variance unchanged. Expanding the centered square of $U-V$ gives $\operatorname{Var}(Z)=9+4-2\times5=3$. Here positive covariance reduces the original variance from $9$ to $3$.`
  ],
  ["3.11", "concept", 1, 0,
    String.raw`In SVRG, suppose the current parameter equals the snapshot $\tilde\theta$. What happens if the two component gradients in $\nabla f_i(\tilde\theta)-\nabla f_j(\tilde\theta)+\nabla F(\tilde\theta)$ use independent uniform indices $i,j$? Assume the component gradients have nonzero variance.`,
    String.raw`在随机方差缩减梯度法中，设当前参数等于快照参数 $\tilde\theta$。若估计量 $\nabla f_i(\tilde\theta)-\nabla f_j(\tilde\theta)+\nabla F(\tilde\theta)$ 的两个样本梯度采用独立均匀下标 $i,j$，会发生什么？假定样本梯度方差非零。`,
    [[String.raw`The estimator is biased and deterministic.`, String.raw`估计量有偏且为确定值。`], [String.raw`The estimator is unbiased with nonzero variance.`, String.raw`估计量无偏，方差非零。`], [String.raw`The estimator always equals the full gradient.`, String.raw`估计量总是等于全梯度。`], [String.raw`The estimator has mean zero for any snapshot.`, String.raw`无论快照参数如何，估计量均值都为零。`]],
    1,
    String.raw`两个样本梯度的期望相等，故差值的期望为零，补上全梯度仍然无偏。设单个样本梯度方差为 $v^2$。独立抽样使中心化后的交叉项期望为零，差的方差为 $2v^2>0$。若共用同一下标，两项逐次相消，方差才会在快照点归零。`,
    String.raw`The two component gradients have the same expectation, so their difference has mean zero. Adding the full gradient gives an unbiased estimator. If the component variance is $v^2$, independence cancels the centered cross term, giving variance $2v^2>0$ for the difference. Using a shared index instead cancels the two terms sample by sample at the snapshot.`
  ],
  ["3.11", "proof", 2, 9,
    String.raw`Let $F(\theta)=n^{-1}\sum_i f_i(\theta)$. In SVRG a snapshot $\tilde\theta$ and its full gradient are computed at the start of an epoch. At inner step $t$ sample a uniform index $i$ and form
$$G_t=\nabla f_i(\theta_t)-\nabla f_i(\tilde\theta)+\nabla F(\tilde\theta).$$
(a) Show that $G_t$ is unbiased for $\nabla F(\theta_t)$. (b) Explain why the variance is small when $\theta_t$ is close to $\tilde\theta$. (c) Count the main computation per epoch, including both the outer loop and $n$ inner steps.`,
    String.raw`设 $F(\theta)=n^{-1}\sum_i f_i(\theta)$。随机方差缩减梯度法每轮开始时保存快照参数 $\tilde\theta$ 并计算其全梯度。内循环第 $t$ 步均匀抽取一个下标 $i$，令
$$G_t=\nabla f_i(\theta_t)-\nabla f_i(\tilde\theta)+\nabla F(\tilde\theta).$$
(a) 证明 $G_t$ 是 $\nabla F(\theta_t)$ 的无偏估计。(b) 解释为何 $\theta_t$ 接近 $\tilde\theta$ 时方差较小。(c) 计入外循环及 $n$ 步内循环，求每一整轮的主要计算量。`,
    null,
    null,
    String.raw`(a) 给定当前点和快照，对新下标取条件期望，
$$\mathbb E_tG_t=\nabla F(\theta_t)-\nabla F(\tilde\theta)+\nabla F(\tilde\theta)=\nabla F(\theta_t).$$

(b) 令 $D_i=\nabla f_i(\theta_t)-\nabla f_i(\tilde\theta)$。两项使用同一下标，当两点重合时 $D_i=0$。若各样本梯度连续，两点接近时每个 $D_i$ 都很小。若各梯度的利普希茨常数至多为 $L$，则
$$\begin{aligned}
\mathbb E_t\|G_t-\mathbb E_tG_t\|^2
&=\mathbb E_t\|D_i\|^2-\|\mathbb E_tD_i\|^2\\
&\le L^2\|\theta_t-\tilde\theta\|^2.
\end{aligned}$$

(c) 外循环计算全梯度要 $n$ 次样本梯度。若只保存全梯度，内循环每步分别在两个位置计算样本梯度，共需 $n+2n=3n$ 次。若预存快照处的 $n$ 个样本梯度，每步只新算一次，每轮约 $2n$ 次，另需 $O(nd)$ 的存储空间。若每次计算为 $O(d)$，两种实现的每轮时间均为 $O(nd)$。`,
    String.raw`(a) Condition on the current point and the snapshot. Averaging over the fresh index gives
$$\mathbb E_tG_t=\nabla F(\theta_t)-\nabla F(\tilde\theta)+\nabla F(\tilde\theta)=\nabla F(\theta_t).$$

(b) Write $D_i=\nabla f_i(\theta_t)-\nabla f_i(\tilde\theta)$. The same index is used twice, so $D_i=0$ at coincident points. For continuous component gradients each difference is small at nearby points. If all component gradients are $L$-Lipschitz,
$$\begin{aligned}
\mathbb E_t\|G_t-\mathbb E_tG_t\|^2
&=\mathbb E_t\|D_i\|^2-\|\mathbb E_tD_i\|^2\\
&\le L^2\|\theta_t-\tilde\theta\|^2.
\end{aligned}$$

(c) The outer full gradient costs $n$ component evaluations. If only the full gradient is saved, the inner loop evaluates two component gradients per step for $n+2n=3n$ evaluations in all. Caching all snapshot gradients reduces this to about $2n$ evaluations with $O(nd)$ extra storage. At $O(d)$ per evaluation, both implementations take $O(nd)$ time per epoch.`
  ],
  ["3.11", "calc", 1, 0,
    String.raw`A SAGA gradient table holds scalar values $(2,5,11)$. Index $2$ is selected and its fresh gradient is $11$. Using the old table to form the estimate, find the estimator and the new table mean.`,
    String.raw`SAGA 的历史梯度表中存有三个标量 $(2,5,11)$。抽到第 $2$ 个样本，新梯度为 $11$。用旧表构造估计量，求该估计量和更新后的表均值。`,
    [[String.raw`$(12,8)$`, String.raw`$(12,8)$`], [String.raw`$(14,8)$`, String.raw`$(14,8)$`], [String.raw`$(11,8)$`, String.raw`$(11,8)$`], [String.raw`$(12,6)$`, String.raw`$(12,6)$`]],
    0,
    String.raw`旧表平均值 $\bar a=6$。令 $h=11$，先计算估计量 $h-a_2+\bar a=11-5+6=12$。由于均匀抽样时 $\mathbb E_t a_i=\bar a$，这个修正不改变期望。随后用 $\bar a+(h-a_2)/3=6+6/3=8$ 更新平均值，最后用 $11$ 覆盖旧值 $5$。`,
    String.raw`The old mean is $\bar a=6$. With $h=11$, first form $h-a_2+\bar a=11-5+6=12$. Under uniform sampling $\mathbb E_t a_i=\bar a$, so the correction preserves the expectation. Update the mean to $\bar a+(h-a_2)/3=6+6/3=8$ before replacing the old entry $5$ by $11$.`
  ],
  ["3.12", "proof", 1, 10,
    String.raw`Consider the momentum update
$$m_t=\beta m_{t-1}+\eta\nabla F(\theta_t),\qquad\theta_{t+1}=\theta_t-m_t,$$
where $0\le\beta<1$ and $\eta>0$. (a) Expand $m_t$ to show that past gradients enter with exponentially decaying weights. (b) If the gradient is the same vector $g$ at every step, what is the long-run effective step size in the negative gradient direction? Use the geometric series.`,
    String.raw`考虑动量更新
$$m_t=\beta m_{t-1}+\eta\nabla F(\theta_t),\qquad\theta_{t+1}=\theta_t-m_t,$$
其中 $0\le\beta<1$，$\eta>0$。(a) 展开 $m_t$，证明历史梯度以指数衰减的权重进入当前动量。(b) 若每步梯度都是同一个向量 $g$，沿负梯度方向的长期有效步长是多少？可用等比级数求和。`,
    null,
    null,
    String.raw`(a) 从第 $1$ 步开始，记 $g_t=\nabla F(\theta_t)$。先有 $m_1=\beta m_0+\eta g_1$，再代入得到 $m_2=\beta^2m_0+\eta(\beta g_1+g_2)$。每做一次更新，旧项都乘以 $\beta$ 并加入 $\eta g_t$，归纳得到
$$m_t=\beta^tm_0+\eta\sum_{j=1}^t\beta^{t-j}g_j.$$
梯度越早，指数 $t-j$ 越大。若 $m_0=0$，初值项消失。

(b) 当所有 $g_j=g$，提取公因子并求和，
$$m_t=\beta^tm_0+\eta\frac{1-\beta^t}{1-\beta}g.$$
由于 $\beta^t\to0$，更新位移 $\theta_{t+1}-\theta_t=-m_t\to-\eta g/(1-\beta)$。故长期有效步长为 $\eta/(1-\beta)$。`,
    String.raw`(a) Start at step $1$ with $g_t=\nabla F(\theta_t)$. We have $m_1=\beta m_0+\eta g_1$, then $m_2=\beta^2m_0+\eta(\beta g_1+g_2)$. Each update multiplies all previous terms by $\beta$ and adds $\eta g_t$. Induction yields
$$m_t=\beta^tm_0+\eta\sum_{j=1}^t\beta^{t-j}g_j.$$
Older gradients have larger exponents $t-j$. The initial term vanishes for $m_0=0$.

(b) For $g_j=g$, factor out $g$ and sum the geometric series,
$$m_t=\beta^tm_0+\eta\frac{1-\beta^t}{1-\beta}g.$$
Since $\beta^t\to0$, the displacement $\theta_{t+1}-\theta_t=-m_t$ tends to $-\eta g/(1-\beta)$. The long-run effective step size is $\eta/(1-\beta)$.`
  ],
  ["3.12", "calc", 1, 0,
    String.raw`Take $m_t=0.5m_{t-1}+0.3g_t$ with $m_0=0$. The nonzero gradients alternate exactly between $g$ and $-g$. Writing $m_t=c_t g_t$, what is $\lim_{t\to\infty}c_t$?`,
    String.raw`令 $m_t=0.5m_{t-1}+0.3g_t$，$m_0=0$。非零梯度在 $g$ 与 $-g$ 之间严格交替。将动量写成 $m_t=c_t g_t$，求 $\lim_{t\to\infty}c_t$。`,
    [[String.raw`$0.6$`, String.raw`$0.6$`], [String.raw`$0.3$`, String.raw`$0.3$`], [String.raw`$0.2$`, String.raw`$0.2$`], [String.raw`$0$`, String.raw`$0$`]],
    2,
    String.raw`早 $k$ 步的梯度为 $g_{t-k}=(-1)^k g_t$。展开动量，得到 $c_t=0.3\sum_{k=0}^{t-1}(-0.5)^k$，极限为 $0.3/(1+0.5)=0.2$。若梯度持续同向，分母变成 $1-0.5$，系数极限为 $0.6$。交替方向会部分抵消。`,
    String.raw`The gradient $k$ steps ago is $g_{t-k}=(-1)^kg_t$. Expanding the recursion gives $c_t=0.3\sum_{k=0}^{t-1}(-0.5)^k$, which tends to $0.3/(1+0.5)=0.2$. A persistent gradient would instead give $0.3/(1-0.5)=0.6$. Alternating signs produce partial cancellation.`
  ],
  ["3.12", "concept", 2, 0,
    String.raw`Heavy-ball momentum uses $\theta_{t+1}=\theta_t-\eta\nabla F(\theta_t)+\beta(\theta_t-\theta_{t-1})$. For a positive definite quadratic, take an eigendirection with $\eta\lambda=1/4$ and $\beta=1/4$. Which describes its error coordinate $z_t$ for arbitrary initial values?`,
    String.raw`重球动量更新为 $\theta_{t+1}=\theta_t-\eta\nabla F(\theta_t)+\beta(\theta_t-\theta_{t-1})$。对正定二次目标，沿某特征方向有 $\eta\lambda=1/4$ 且 $\beta=1/4$。对任意初值，该方向误差坐标 $z_t$ 的通解是哪一项？`,
    [[String.raw`$z_t=C(1/2)^t$`, String.raw`$z_t=C(1/2)^t$`], [String.raw`$z_t=C_1+C_2(1/4)^t$`, String.raw`$z_t=C_1+C_2(1/4)^t$`], [String.raw`$z_t=C_1(1/2)^t+C_2(-1/2)^t$`, String.raw`$z_t=C_1(1/2)^t+C_2(-1/2)^t$`], [String.raw`$z_t=(C_1+C_2t)(1/2)^t$`, String.raw`$z_t=(C_1+C_2t)(1/2)^t$`]],
    3,
    String.raw`将更新式减去最优点并投影，得 $z_{t+1}=(1+\beta-\eta\lambda)z_t-\beta z_{t-1}=z_t-z_{t-1}/4$。代入 $z_t=r^t$，得到 $r^2-r+1/4=(r-1/2)^2=0$。重根给出两个线性无关的解 $(1/2)^t$ 与 $t(1/2)^t$。二者都趋于零，但一般不能只保留第一项。`,
    String.raw`Subtract the minimizer and project the update to get $z_{t+1}=(1+\beta-\eta\lambda)z_t-\beta z_{t-1}=z_t-z_{t-1}/4$. Substitution of $z_t=r^t$ gives $r^2-r+1/4=(r-1/2)^2=0$. The repeated root yields two independent solutions $(1/2)^t$ and $t(1/2)^t$. Both vanish asymptotically, and both are needed for general initial values.`
  ],
  ["3.12", "calc", 1, 0,
    String.raw`For $F(x)=x^2/2$, take $x_{t-1}=1$, $x_t=3$, $\beta=1/2$ and $\eta=1/4$. Nesterov's method extrapolates to $y_t=x_t+\beta(x_t-x_{t-1})$ before taking a gradient step there. What is $x_{t+1}$?`,
    String.raw`设 $F(x)=x^2/2$，$x_{t-1}=1$，$x_t=3$，$\beta=1/2$，$\eta=1/4$。内斯特罗夫加速法先外推至 $y_t=x_t+\beta(x_t-x_{t-1})$，再从该点做一次梯度下降。求 $x_{t+1}$。`,
    [[String.raw`$13/4$`, String.raw`$13/4$`], [String.raw`$3$`, String.raw`$3$`], [String.raw`$9/4$`, String.raw`$9/4$`], [String.raw`$4$`, String.raw`$4$`]],
    1,
    String.raw`先求外推点 $y_t=3+(3-1)/2=4$。因 $F'(x)=x$，外推处的梯度为 $4$，故 $x_{t+1}=4-4/4=3$。若沿用重球动量法，在当前点 $x_t$ 取梯度，则结果是 $4-3/4=13/4$。`,
    String.raw`The extrapolated point is $y_t=3+(3-1)/2=4$. Since $F'(x)=x$, the gradient there equals $4$. The update gives $x_{t+1}=4-4/4=3$. Evaluating the gradient at the current point $x_t$ as in heavy-ball momentum would give $4-3/4=13/4$.`
  ]
]);

# Traffic assignment

Kathmandu Flow assigns one homogeneous passenger-car-unit (PCU) class to a directed graph. The result describes a static, steady demand period under the selected assumptions. Travel costs use seconds, flow and capacity use PCU/hour, and total system travel time has units of PCU-seconds per hour of demand. The interface converts seconds to minutes and may express the total as PCU-hours per hour of demand.

## Directed graph and cost

Let $G=(V,E)$. Every directed edge has a stable ID, origin and destination, capacity $c_e$, and a travel-time function $t_e(x)$. Road geometry and direction are separate inputs. A road closure removes its corresponding edges from feasible paths.

Dijkstra finds shortest paths with finite, nonnegative costs. Input order resolves ties deterministically, including paths on a graph with parallel edges and zero-cost connectors. Directed reachability separates served OD pairs from unserved pairs. The solver reports unserved demand, affected OD pairs and reason. Flow on paths conserves demand at each origin and destination and has zero net flow at intermediate nodes.

For BPR demonstration costs,

```text
t_e(x)  = t0_e [1 + alpha_e (x / c_e)^beta_e]
t'_e(x) = (t0_e alpha_e beta_e / c_e) (x / c_e)^(beta_e - 1)
T_e(x)  = t0_e [x + alpha_e c_e (x / c_e)^(beta_e + 1) / (beta_e + 1)]
m_e(x)  = t_e(x) + x t'_e(x)
        = t0_e [1 + alpha_e (1 + beta_e) (x / c_e)^beta_e]
```

Here $T_e$ integrates travel time from zero flow to $x$, and $m_e$ is the marginal cost. Demonstration defaults of $\alpha=0.15$ and $\beta=4$ are conventional assumptions. A synthetic analytical fixture can use a linear cost $a_e + b_e x$ instead. Capacity is positive, flows and times are nonnegative, and invalid or nonfinite calculations are errors.

## Frank–Wolfe assignment

Wardrop user equilibrium (UE) minimizes the Beckmann potential $F(x)=\sum_e T_e(x)$ over flows obtained by assigning served OD demand to feasible paths. At equilibrium, used paths for the same OD pair have equal minimum travel cost.

System optimum (SO) minimizes the system travel time $F(x)=\sum_e x_e t_e(x_e)$. Its gradient uses marginal cost $m_e(x)$, while actual traveler time uses $t_e(x)$.

The solver initializes with all-or-nothing assignment on free-flow costs. For each Frank–Wolfe iteration it recomputes the gradient, performs an all-or-nothing shortest-path assignment for direction $d=y-x$, and selects $\lambda\in[0,1]$ to minimize $F(x+\lambda d)$. The gap check precedes line search. If the directional derivative at 1 is nonpositive, the solver takes the full step. Otherwise it brackets the root with 48 bisection steps. The update is a convex combination of feasible assignments, preserving nonnegative and conserved flow.

With the applicable cost vector $g$, the relative gap is

```text
gap = (dot(x, g) - dot(y, g)) / dot(x, g)
```

For UE the denominator is system travel time and $\operatorname{dot}(y,g)$ is the served OD demand weighted by shortest costs. For SO the gap uses marginal costs to measure optimality. An empty demand or zero denominator gives zero gap. A run reports its stopping reason and relative gap as well as served/unserved demand, objective, total and mean actual time, and per-edge results. The Braess lesson and the assignment kernel default to a relative gap tolerance of $10^{-6}$. The map uses a relative gap target of $10^{-3}$ (0.1%) for baseline and experiment to balance responsiveness and precision. Both use the default 2000 iteration cap and 5,000 ms runtime guard. Budget stops are reported independently from convergence. The assignment order and iteration updates are deterministic. Hardware-dependent time-budget stops can return earlier approximations.

## Braess analytical fixture

A single OD pair sends 4,000 PCU/hour from O to D. O→A and B→D each cost $x/100$ minutes, O→B and A→D cost 45 minutes each, and A→B is a zero-minute shortcut when open.

| Shortcut | UE mean |     SO mean |
| -------- | ------: | ----------: |
| Closed   |  65 min |      65 min |
| Open     |  80 min | 64.6875 min |

With the shortcut closed, 2,000 PCU/hour take each side and both paths cost $20+45=65$ minutes. When the shortcut opens, each individual can favor the shortcut. At UE all 4,000 use O→A→B→D, taking $40+40=80$ minutes. Either alternative costs 85 minutes for an individual at those edge flows.

For SO with the shortcut open, symmetry gives $a$ on each side-only path and $b$ on the shortcut, with $2a+b=4000$. Each variable-cost edge carries $4000-a$, so the objective in PCU-minutes per hour is $2(4000-a)^2/100 + 90a$. Setting its derivative to zero gives $a=1750$ and $b=500$, with 258,750 PCU-minutes per hour or 64.6875 minutes per served PCU. Regression tests check all four means within 0.001 minute and shortcut flows within 0.05 PCU/hour.

## Interpretation and extensions

Volume over capacity is a modeled loading ratio. V/C buckets count open directed edges below 0.5, at least 0.5 and below 1, or at least 1. Total delay sums $x_e(t_e(x_e)-t_e(0))$ across edges. Compare mean cost together with served and unserved demand since closures can disconnect trips. Price of anarchy compares UE and SO system travel times on the same graph and demand when both are valid and the SO total is positive. The OD output is the shortest current travel time under final link flows. It can differ from the average time of assigned routes, particularly for SO. Zero-demand OD entries have no calculated shortest time. Path and OD comparisons depend on the assumptions and the reported convergence.

Static assignment does not simulate queue spillback, lane changing, blocking back or within-period traffic evolution. Synthetic OD and default costs provide reproducible experiments. Future calibration would use permitted counts and travel times with regularized demand inverse estimation, held-out validation and uncertainty checks. Future movement-level signal experiments can use effective capacity $c_{eff}=s g/C$, with saturation flow $s$, effective green $g$ and cycle $C$. Keep signal movements and phases explicit.

Future optimization ranks evaluated interventions under gateway, reachability and budget constraints. Compare multiple demand realizations and show worst-case outcomes, unserved demand and objective trade-offs. Future dynamic work may evaluate a cell transmission model with receiving/sending constraints, merges, conservation and a time step consistent with free-flow speed and cell length.

[Traffic analysis methods](https://ops.fhwa.dot.gov/publications/fhwahop13015/sec2.htm) · [Traffic assignment reference](https://ops.fhwa.dot.gov/publications/fhwahop21014/chap4.htm)

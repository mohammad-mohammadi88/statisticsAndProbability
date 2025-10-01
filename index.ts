const logItem = (...logs: any[]): void => console.log("    ", ...logs);
const logHeader = (log: string): void => console.log("\n  ", log);

const main = (p: boolean, q: boolean): void => {
    console.log("arrangement for p =", p, "and q =", q);

    // ~ = !
    logHeader("~ = !");
    logItem("~p:", !p);
    logItem("~q:", !q);
    logItem("~~p:", !!p);

    // ∧ = && and ∨ = ||
    logHeader("∧ = && and ∨ = ||");
    logItem("p ∨ q:", p || q);
    logItem("q ∨ p:", q || p);
    logItem("p ∧ q:", p && q);
    logItem("q ∧ p:", q && p);

    // ∧ + ∨ + ~
    logHeader("∧ + ∨ + ~");
    logItem("p ∨ (~p) is always T(true)", p || ~p);
    logItem("p ∧ (~p) is always F(false)", p && !p);
    logItem("~(p ∨ q):", !(p || q), "≡ ~p ∧ ~q:", !p && !q);
    logItem("~(p ∧ q):", !(p && q), "≡ ~p ∨ ~q:", !p || !q);
    logItem("~(~p ∧ q):", !(!p && q), "≡ p ∨ ~q:", p || !q);
    logItem("~(~p ∨ q):", !(!p || q), "≡ p ∧ ~q:", p && !q);

    // ∧ + ∨ + ~ + => + <=
    logHeader("∧ + ∨ + ~ + => + <=");
    logItem("p => q:", !p || q);
    logItem("p => q ≡ ~p ∨ q ≡ ~p => ~q:", !p || q);
    logItem("q <= p ≡ ~q ∨ p ≡ ~q => ~p:", !q || p);
    logItem("~p => q ≡ p ∨ q:", p || q);
    logItem("~q <= p ≡ q ∨ p:", q || p);

    // ∧ + ∨ + ~ + <=>
    logHeader("∧ + ∨ + ~ + <=>");
    logItem(
        "p <=> q ≡ q <=> p ≡ (~p ∨ q) ∧ (~q ∨ p):",
        (!p || q) && (!q || p),
        "and even we can say p === q"
    );

    console.log("\n");
};
type Condition = [boolean, boolean];
/*
    p   q
    T   T
    T   F
    F   T
    F   F
*/
const conditions: Condition[] = [
    [true, true],
    [true, false],
    [false, true],
    [false, false],
];

conditions.forEach((condition) => main(...condition));

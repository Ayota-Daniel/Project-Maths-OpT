type TokenType = "number" | "operator" | "eof";

interface Token {
  type: TokenType;
  value: string;
}

type ParseErrorType =
  | "INVALID_TOKEN"
  | "UNEXPECTED_TOKEN"
  | "DIVISION_BY_ZERO"
  | "NUMBER_NOT_ALLOWED";

type ASTNode = NumberNode | UnaryNode | BinaryNode;

interface NumberNode {
  kind: "Number";
  value: number;
}

interface UnaryNode {
  kind: "Unary";
  operator: "-";
  operand: NumberNode;
}

interface BinaryNode {
  kind: "Binary";
  operator: "+" | "-" | "*" | "/";
  left: ASTNode;
  right: ASTNode;
}

export class ExpressionError extends Error {
  constructor(
    public readonly type: ParseErrorType,
    message: string,
  ) {
    super(message);
  }
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  const expr = input.replace(/\s+/g, "");
  let i = 0;

  while (i < expr.length) {
    const char = expr[i];

    if (/\d/.test(char!)) {
      let num = char;
      i++;

      while (i < expr.length && /\d/.test(expr[i]!)) {
        num += expr[i++]!;
      }

      tokens.push({ type: "number", value: num! });
      continue;
    }

    if ("+-*/".includes(char!)) {
      tokens.push({ type: "operator", value: char! });
      i++;
      continue;
    }

    throw new ExpressionError("INVALID_TOKEN", `Invalid character: ${char}`);
  }

  tokens.push({ type: "eof", value: "" });
  return tokens;
}

class Parser {
  private pos = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly allowedNumbers: readonly number[],
  ) {}

  private peek(): Token {
    return this.tokens[this.pos]!;
  }

  private consume(): Token {
    return this.tokens[this.pos++]!;
  }

  parse(): ASTNode {
    const expr = this.parseExpression();

    if (this.peek().type !== "eof") {
      throw new ExpressionError(
        "UNEXPECTED_TOKEN",
        "Unexpected token at end of expression",
      );
    }

    return expr;
  }

  private parseExpression(): ASTNode {
    let node = this.parseTerm();

    while (
      this.peek().type === "operator" &&
      (this.peek().value === "+" || this.peek().value === "-")
    ) {
      const op = this.consume().value as "+" | "-";
      const right = this.parseTerm();
      node = { kind: "Binary", operator: op, left: node, right };
    }

    return node;
  }

  private parseTerm(): ASTNode {
    let node = this.parseFactor();

    while (
      this.peek().type === "operator" &&
      (this.peek().value === "*" || this.peek().value === "/")
    ) {
      const op = this.consume().value as "*" | "/";
      const right = this.parseFactor();
      node = { kind: "Binary", operator: op, left: node, right };
    }

    return node;
  }

  private parseFactor(): ASTNode {
    const token = this.peek();

    // Unary minus
    if (token.type === "operator" && token.value === "-") {
      this.consume();
      const number = this.parseNumber();
      return { kind: "Unary", operator: "-", operand: number };
    }

    return this.parseNumber();
  }

  private parseNumber(): NumberNode {
    const token = this.consume();

    if (token.type !== "number") {
      throw new ExpressionError("UNEXPECTED_TOKEN", "Expected number");
    }

    const value = Number(token.value);

    if (!this.allowedNumbers.includes(Math.abs(value))) {
      throw new ExpressionError(
        "NUMBER_NOT_ALLOWED",
        `Number not allowed: ${value}`,
      );
    }

    return { kind: "Number", value };
  }
}

function evaluate(node: ASTNode): number {
  switch (node.kind) {
    case "Number":
      return node.value;

    case "Unary":
      return -evaluate(node.operand);

    case "Binary": {
      const left = evaluate(node.left);
      const right = evaluate(node.right);

      switch (node.operator) {
        case "+":
          return left + right;
        case "-":
          return left - right;
        case "*":
          return left * right;
        case "/":
          if (right === 0) {
            throw new ExpressionError("DIVISION_BY_ZERO", "Division by zero");
          }
          return left / right;
      }
    }
  }
}

export function evaluateExpression(
  input: string,
  allowedNumbers: readonly number[],
): number {
  const tokens = tokenize(input);
  const parser = new Parser(tokens, allowedNumbers);
  const ast = parser.parse();
  return evaluate(ast);
}

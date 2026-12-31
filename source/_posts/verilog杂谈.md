---
title: "Verilog 中的数值表示方法与运算符"
date: 2024-08-25 00:00:00
categories:
  - "技术笔记"
---

## Verilog 中的数值表示方法

### 二进制 (Binary)

使用前缀 `b` 或 `B`，并以 `数字'` 开头。

**示例:**

```verilog
4'b1010 // 表示4位的二进制数1010
```

### 八进制 (Octal)

使用前缀 `o` 或 `O`，并以 `数字'` 开头。

**示例:**

```verilog
4'o12 // 表示4位的八进制数12（对应二进制为1010）
```

### 十进制 (Decimal)

直接使用数字，或者用 `d` 或 `D` 前缀。

**示例:**

```verilog
4'd10 // 表示十进制数10
```

### 十六进制 (Hexadecimal)

使用前缀 `h` 或 `H`，并以 `数字'` 开头。

**示例:**

```verilog
4'hA // 表示4位的十六进制数A（对应二进制为1010）
```

## Verilog 中的运算符

### 算术运算符

- `+` : 加法
- `-` : 减法
- `*` : 乘法
- `/` : 除法
- `%` : 取模

### 比较运算符

- `==` : 相等
- `!=` : 不等
- `<` : 小于
- `<=` : 小于等于
- `>` : 大于
- `>=` : 大于等于

### 逻辑运算符

- `&&` : 逻辑与
- `||` : 逻辑或
- `!` : 逻辑非

### 按位运算符

- `&` : 按位与
- `|` : 按位或
- `^` : 按位异或
- `~` : 按位非
- `<<` : 左移
- `>>` : 右移

### 连接运算符

- `{}` : 连接操作符，例如 `{2'b10, 2'b11}` 会连接成 `4'b1011`

### 条件运算符

- `?:` : 条件操作符，例如 `a ? b : c` 表示如果 `a` 为真，则选择 `b`，否则选择 `c`

## Verilog 中的关键字

### 模块定义和结束

- `module`
- `endmodule`

### 数据类型

- `wire`
- `reg`
- `tri`
- `tri0`
- `tri1`
- `triand`
- `trior`
- `trireg`
- `wand`
- `wor`
- `integer`
- `real`
- `realtime`
- `time`
- `supply0`
- `supply1`
- `parameter`
- `localparam`

### 常量与赋值

- `defparam`
- `assign`
- `deassign`
- `initial`
- `always`
- `force`
- `release`

### 控制结构

- `if`
- `else`
- `case`
- `endcase`
- `casex`
- `casez`
- `forever`
- `repeat`
- `while`
- `for`
- `begin`
- `end`
- `fork`
- `join`
- `wait`
- `disable`

### 运算符

- `and`
- `or`
- `xor`
- `not`
- `nand`
- `nor`
- `xnor`

### 任务与函数

- `function`
- `endfunction`
- `task`
- `endtask`

### 输入/输出声明

- `input`
- `output`
- `inout`

### 事件控制

- `posedge`
- `negedge`
- `event`

### 仿真控制

- `timescale`
- `specify`
- `endspecify`
- `specparam`
- `scalared`
- `vectored`

### 系统任务与函数

- `$display`
- `$finish`
- `$stop`
- `$time`
- `$stime`
- `$realtime`
- `$setup`
- `$hold`
- `$monitor`
- `$monitoroff`
- `$monitoron`
- `$displayb`
- `$displayo`
- `$displayh`
- `$displaytime`
- `$strobe`
- `$showvars`

### 设计单元声明

- `primitive`
- `endprimitive`
- `table`
- `endtable`
- `cell`
- `config`
- `design`
- `instance`
- `library`
- `liblist`
- `use`
- `pulse`
- `delay_mode_distributed`
- `delay_mode_path`
- `delay_mode_unit`
- `delay_mode_zero`

### 杂项

- `generate`
- `genvar`
- `endgenerate`
- `default`
- `highz0`
- `highz1`
- `rnmos`
- `rpmos`
- `rtran`
- `rtranif0`
- `rtranif1`
- `tran`
- `tranif0`
- `tranif1`
- `bufif0`
- `bufif1`
- `notif0`
- `notif1`
- `pullup`
- `pulldown`
- `showcancelled`
- `endconfig`

这些关键字和运算符在 Verilog 中具有特定的语法功能，使用时需要遵循特定的语法规则。掌握这些内容有助于编写高效且正确的 Verilog 代码。

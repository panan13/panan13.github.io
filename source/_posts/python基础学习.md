---
title: "Python 语法总览"
date: 2024-08-26 00:00:00
categories:
  - "编程"
  - "Python"
tags:
  - "学习"
  - "编程"
  - "Python"
---

# Python 语法总览

Python 是一种功能强大且易于学习的编程语言，涵盖了从基本的语法到高级的编程范式。以下是 Python 的所有主要语法和概念的概述，按主题分类。

## 1. 基础语法

- **变量与数据类型**：
  
  
  
  - **变量赋值**：`x = 10`
  - **数据类型**：`int`、`float`、`str`、`bool`
  - **类型转换**：`int("10")`、`str(10)`
- **运算符**：
  
  
  
  - **算术运算符**：`+`、`-`、`*`、`/`、`%`、`//`（整除）、`**`（幂运算）
  - **比较运算符**：`==`、`!=`、`>`、`<`、`>=`、`<=`
  - **逻辑运算符**：`and`、`or`、`not`
  - **赋值运算符**：`=`、`+=`、`-=`、`*=`、`/=` 等
- **条件语句**：
  
  
  
  - `if`、`elif`、`else` 用于控制程序的流程。
    ```python
    if x > 10:
        print("x is greater than 10")
    elif x == 10:
        print("x is 10")
    else:
        print("x is less than 10")
    ```
- **循环**：
  
  
  
  - **`for` 循环**：用于遍历序列。
    ```python
    for i in range(5):
        print(i)
    ```
  - **`while` 循环**：当条件为真时重复执行代码块。
    ```python
    while x < 10:
        print(x)
        x += 1
    ```
- **函数**：
  
  
  
  - 定义函数使用 `def` 关键字，可以有默认参数和可变参数。
    ```python
    def add(a, b=2):
        return a + b
    
    def multiply(*args):
        result = 1
        for num in args:
            result *= num
        return result
    ```

## 2. 数据结构

- **列表（List）**：
  
  
  
  - 可变的有序集合，用 `[]` 表示。
    ```python
    my_list = [1, 2, 3]
    my_list.append(4)
    print(my_list[0])  # 访问元素
    ```
- **元组（Tuple）**：
  
  
  
  - 不可变的有序集合，用 `()` 表示。
    ```python
    my_tuple = (1, 2, 3)
    print(my_tuple[0])
    ```
- **字典（Dictionary）**：
  
  
  
  - 键值对的集合，用 `{}` 表示。
    ```python
    my_dict = {"name": "Alice", "age": 25}
    print(my_dict["name"])
    ```
- **集合（Set）**：
  
  
  
  - 无序且无重复元素的集合，用 `{}` 表示。
    ```python
    my_set = {1, 2, 3}
    my_set.add(4)
    ```

## 3. 高级语法

- **列表推导式**：
  
  
  
  - 一种简洁地生成列表的方式。
    ```python
    squares = [x**2 for x in range(10)]
    ```
- **生成器（Generator）**：
  
  
  
  - 使用 `yield` 关键字返回生成器对象，支持惰性求值。
    ```python
    def generate_numbers():
        for i in range(10):
            yield i
    ```
- **装饰器（Decorator）**：
  
  
  
  - 用于修改函数或方法的行为。
    ```python
    def decorator(func):
        def wrapper(*args, **kwargs):
            print("Function is called")
            return func(*args, **kwargs)
        return wrapper
    ```
- **面向对象编程（OOP）**：
  
  
  
  - **类与对象**：使用 `class` 定义类，可以包含属性和方法。
    
    
    
    ```python
    class Person:
        def __init__(self, name, age):
            self.name = name
            self.age = age
    
        def greet(self):
            print(f"Hello, my name is {self.name}")
    
    p = Person("Alice", 25)
    p.greet()
    ```
  - **继承**：一个类可以继承另一个类的属性和方法。
    
    
    
    ```python
    class Student(Person):
        def __init__(self, name, age, student_id):
            super().__init__(name, age)
            self.student_id = student_id
    ```
  - **多态性**：同一个方法在不同对象中有不同实现。
  - **封装**：通过定义私有属性和方法实现。

## 4. 模块与包

- **导入模块**：
  
  
  
  - 使用 `import` 或 `from ... import ...` 导入标准库或自定义模块。
    ```python
    import math
    from math import sqrt
    ```
- **自定义模块**：
  
  
  
  - 将代码写入 `.py` 文件，通过 `import` 导入使用。
- **包（Package）**：
  
  
  
  - 包是包含模块的文件夹，文件夹下需要有一个 `__init__.py` 文件。

## 5. 异常处理

- **异常捕获**：
  
  
  
  - 使用 `try`、`except` 捕获和处理异常，避免程序崩溃。
    ```python
    try:
        result = 10 / 0
    except ZeroDivisionError as e:
        print("Cannot divide by zero!")
    finally:
        print("This will always execute")
    ```
- **自定义异常**：
  
  
  
  - 可以通过继承 `Exception` 类定义自己的异常类型。

## 6. 文件操作

- **文件读写**：
  - 使用 `open` 打开文件，`read` 或 `write` 进行读写操作。
    ```python
    with open("file.txt", "r") as file:
        content = file.read()
    
    with open("file.txt", "w") as file:
        file.write("Hello, World!")
    ```

## 7. 标准库

- **常用模块**：
  - `os`：用于操作系统相关功能。
  - `sys`：用于系统参数和函数。
  - `datetime`：用于处理日期和时间。
  - `random`：用于生成随机数。
  - `json`：用于处理 JSON 数据。

## 8. 并发编程

- **线程与进程**：
  
  
  
  - 使用 `threading` 和 `multiprocessing` 模块实现多线程和多进程。
    ```python
    from threading import Thread
    def print_numbers():
        for i in range(10):
            print(i)
    t = Thread(target=print_numbers)
    t.start()
    ```
- **异步编程**：
  
  
  
  - 使用 `asyncio` 模块实现异步 I/O 操作。
    ```python
    import asyncio
    
    async def fetch_data():
        await asyncio.sleep(2)
        return "Data fetched"
    
    asyncio.run(fetch_data())
    ```

## 9. 其他

- **内置函数**：
  
  
  
  - 常见的内置函数如 `len()`、`sum()`、`min()`、`max()`、`map()`、`filter()` 等。
- **条件表达式**：
  
  
  
  - 类似三元操作符：`x = a if condition else b`
- **文档字符串（Docstring）**：
  
  
  
  - 用于为函数、类或模块添加文档说明，使用三引号 `""" ... """` 包围。

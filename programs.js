const programs = [
  {
    id: 1,
    title: "Student Class – Encapsulation & Garbage Collection",
    language: "Java",
    question: "Create a class Student using encapsulation (private variables with getter/setter). Create an object and display details. Also demonstrate garbage collection.",
    code: `class Student {
  private int id;
  private String name;

  public void setId(int id) { this.id = id; }
  public void setName(String name) { this.name = name; }

  public void display() {
    System.out.println("ID: " + id);
    System.out.println("Name: " + name);
  }

  // Garbage collection method
  protected void finalize() {
    System.out.println("Object is garbage collected");
  }
}

public class Test {
  public static void main(String[] args) {
    Student s1 = new Student();
    s1.setId(101);
    s1.setName("Amit");
    s1.display();
    s1 = null;   // eligible for GC
    System.gc(); // request GC
  }
}`,
    output: `ID: 101
Name: Amit
Object is garbage collected`,
    explanation: "Encapsulation hides data using private fields and exposes them via public getters/setters. finalize() is called before GC destroys the object."
  },

  {
    id: 2,
    title: "Runtime Polymorphism – Shape, Rectangle, Circle",
    language: "Java",
    question: "Create a class Shape with method area(). Create subclasses Rectangle and Circle that override the method. Demonstrate runtime polymorphism.",
    code: `class Shape {
  void area() { System.out.println("Calculating area"); }
}

class Rectangle extends Shape {
  void area() {
    int length = 5, width = 3;
    System.out.println("Rectangle Area: " + (length * width));
  }
}

class Circle extends Shape {
  void area() {
    double r = 2;
    System.out.println("Circle Area: " + (3.14 * r * r));
  }
}

public class Test {
  public static void main(String[] args) {
    Shape s;
    s = new Rectangle(); s.area();
    s = new Circle();    s.area();
  }
}`,
    output: `Rectangle Area: 15
Circle Area: 12.56`,
    explanation: "Runtime polymorphism uses a parent class reference to call overridden child class methods. The method is resolved at runtime."
  },

  {
    id: 3,
    title: "Abstract Class Vehicle + Lambda Expression",
    language: "Java",
    question: "Create an abstract class Vehicle with abstract method start(). Create class Car that implements it. Create a functional interface and use lambda to multiply two numbers.",
    code: `// Abstract class
abstract class Vehicle {
  abstract void start();
}

// Child class
class Car extends Vehicle {
  void start() { System.out.println("Car starts with key"); }
}

// Functional Interface
interface Multiply {
  int mul(int a, int b);
}

public class Test {
  public static void main(String[] args) {
    // Abstract class usage
    Vehicle v = new Car();
    v.start();

    // Lambda expression
    Multiply m = (x, y) -> x * y;
    System.out.println("Multiplication: " + m.mul(4, 5));
  }
}`,
    output: `Car starts with key
Multiplication: 20`,
    explanation: "Abstract classes enforce method implementation. Functional interfaces with a single abstract method can be implemented via lambda expressions."
  },

  {
    id: 4,
    title: "ArrayList, Set, Map – Hashing & Duplicates",
    language: "Java",
    question: "Write a Java program to demonstrate ArrayList, Set, and Map. Add elements and display them. Show how Hashing avoids duplicate values.",
    code: `import java.util.*;

public class Test {
  public static void main(String[] args) {
    // ArrayList — duplicates allowed
    ArrayList<String> list = new ArrayList<>();
    list.add("Amit");
    list.add("Ravi");
    list.add("Amit"); // duplicate allowed
    System.out.println("ArrayList: " + list);

    // Set (HashSet) — no duplicates
    Set<String> set = new HashSet<>();
    set.add("Amit");
    set.add("Ravi");
    set.add("Amit"); // duplicate not stored
    System.out.println("Set: " + set);

    // Map (HashMap) — key replaces on duplicate
    Map<Integer, String> map = new HashMap<>();
    map.put(1, "Amit");
    map.put(2, "Ravi");
    map.put(1, "Sita"); // replaces value for key 1
    System.out.println("Map: " + map);
  }
}`,
    output: `ArrayList: [Amit, Ravi, Amit]
Set: [Amit, Ravi]
Map: {1=Sita, 2=Ravi}`,
    explanation: "ArrayList allows duplicates. HashSet uses hashing to prevent duplicates. HashMap replaces the value when the same key is inserted again."
  },

  {
    id: 5,
    title: "Threads – Priority & Synchronization",
    language: "Java",
    question: "Write a Java program to create two threads. Set thread priorities and demonstrate synchronization.",
    code: `class Table {
  synchronized void printTable(int n) {
    for (int i = 1; i <= 5; i++) {
      System.out.println(n * i);
      try { Thread.sleep(500); } catch (Exception e) {}
    }
  }
}

class MyThread1 extends Thread {
  Table t;
  MyThread1(Table t) { this.t = t; }
  public void run() { t.printTable(5); }
}

class MyThread2 extends Thread {
  Table t;
  MyThread2(Table t) { this.t = t; }
  public void run() { t.printTable(10); }
}

public class Test {
  public static void main(String[] args) {
    Table obj = new Table();
    MyThread1 t1 = new MyThread1(obj);
    MyThread2 t2 = new MyThread2(obj);
    t1.setPriority(Thread.MAX_PRIORITY);
    t2.setPriority(Thread.MIN_PRIORITY);
    t1.start(); t2.start();
  }
}`,
    output: `5
10
15
20
25
10
20
30
40
50`,
    explanation: "synchronized keyword prevents two threads from executing the same method simultaneously. Thread priority hints the scheduler which thread to prefer."
  },

  {
    id: 6,
    title: "Exception Handling – try/catch/finally + Custom Exception",
    language: "Java",
    question: "Demonstrate try, catch, finally, throw. Create a user-defined exception.",
    code: `// User-defined Exception
class InvalidAmountException extends Exception {
  InvalidAmountException(String msg) { super(msg); }
}

public class Test {
  public static void main(String[] args) {
    int amount = -500;
    try {
      if (amount < 0)
        throw new InvalidAmountException("Amount cannot be negative");
      System.out.println("Valid Amount");
    } catch (InvalidAmountException e) {
      System.out.println("Exception: " + e.getMessage());
    } finally {
      System.out.println("Execution Completed");
    }
  }
}`,
    output: `Exception: Amount cannot be negative
Execution Completed`,
    explanation: "Custom exceptions extend the Exception class. throw manually triggers an exception. finally always executes regardless of exception occurrence."
  },

  {
    id: 7,
    title: "Servlet – Student Registration Form Validation",
    language: "Java (Servlet)",
    question: "Create a Java Servlet to validate Student Registration Form: 1) All fields compulsory. 2) Roll No numeric. 3) Name without special characters.",
    code: `// ---- HTML Form ----
<form action="StudentServlet" method="post">
  Roll No: <input type="text" name="roll"><br><br>
  Name:    <input type="text" name="name"><br><br>
  <input type="submit" value="Submit">
</form>

// ---- StudentServlet.java ----
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class StudentServlet extends HttpServlet {
  protected void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();
    String roll = req.getParameter("roll");
    String name = req.getParameter("name");
    String error = "";

    if (roll.isEmpty() || name.isEmpty())
      error += "All fields are compulsory.<br>";
    if (!roll.matches("\\\\d+"))
      error += "Roll No must be numeric.<br>";
    if (!name.matches("[a-zA-Z ]+"))
      error += "Name should not contain special characters.<br>";

    if (!error.isEmpty())
      out.println("<h3 style='color:red'>" + error + "</h3>");
    else {
      out.println("<h3 style='color:green'>Valid Data</h3>");
      out.println("Roll: " + roll + "<br>Name: " + name);
    }
  }
}`,
    output: `Roll: 101
Name: Amit`,
    explanation: "Servlet doPost() reads form parameters. Regex \\d+ validates numeric Roll No and [a-zA-Z ]+ ensures no special characters in name."
  },

  {
    id: 8,
    title: "Servlet – Login with Cookie & Welcome Message",
    language: "Java (Servlet)",
    question: "Create a servlet to: 1) Validate login fields. 2) Store username in cookie. 3) Display welcome message.",
    code: `// ---- HTML Form ----
<form action="LoginServlet" method="post">
  Username: <input type="text"     name="uname"><br><br>
  Password: <input type="password" name="pass"><br><br>
  <input type="submit" value="Login">
</form>

// ---- LoginServlet.java ----
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class LoginServlet extends HttpServlet {
  protected void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    String uname = req.getParameter("uname");
    String pass  = req.getParameter("pass");
    if (uname.isEmpty() || pass.isEmpty()) {
      res.getWriter().println("All fields required");
    } else {
      Cookie c = new Cookie("user", uname);
      res.addCookie(c);
      res.sendRedirect("WelcomeServlet");
    }
  }
}

// ---- WelcomeServlet.java ----
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class WelcomeServlet extends HttpServlet {
  protected void doGet(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    Cookie[] cookies = req.getCookies();
    String user = "";
    for (Cookie c : cookies)
      if (c.getName().equals("user")) user = c.getValue();
    res.getWriter().println("Welcome " + user);
  }
}`,
    output: `Welcome Amit`,
    explanation: "Cookie stores client-side data like username. sendRedirect() sends the browser to WelcomeServlet which reads the cookie and displays the welcome message."
  },

  {
    id: 9,
    title: "Servlet – Employee Validation & User Count",
    language: "Java (Servlet)",
    question: "Create a servlet to: 1) Validate employee name. 2) Count number of users using instance variable. 3) Display total count.",
    code: `import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class EmployeeServlet extends HttpServlet {
  int count = 0; // instance variable persists across requests

  public void init() {
    System.out.println("Servlet Initialized");
  }

  protected void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    count++;
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();
    String name = req.getParameter("name");

    if (name == null || name.isEmpty()) {
      out.println("<h3 style='color:red'>Name is required</h3>");
    } else {
      out.println("<h3>Welcome " + name + "</h3>");
      out.println("<p>Total Users: " + count + "</p>");
    }
  }

  public void destroy() {
    System.out.println("Servlet Destroyed");
  }
}`,
    output: `First user:  Welcome Amit  — Total Users: 1
Second user: Welcome Ravi  — Total Users: 2
Invalid:     Name is required`,
    explanation: "Servlets are singleton objects. An instance variable like count persists across all requests. init() and destroy() are lifecycle methods of the servlet."
  },

  {
    id: 10,
    title: "JSP – Employee Form Insert into MySQL",
    language: "Java (JSP)",
    question: "Create a JSP application to accept Employee details (ID, Name, Salary) from a form and store them into a MySQL database. Display a success message.",
    code: `<!-- ---- empform.jsp ---- -->
<html><body>
<h2>Employee Form</h2>
<form action="empinsert.jsp" method="post">
  ID:     <input type="text" name="id"><br><br>
  Name:   <input type="text" name="name"><br><br>
  Salary: <input type="text" name="salary"><br><br>
  <input type="submit" value="Submit">
</form>
</body></html>

<!-- ---- empinsert.jsp ---- -->
<%@ page import="java.sql.*" %>
<html><body>
<%
  int id    = Integer.parseInt(request.getParameter("id"));
  String name = request.getParameter("name");
  int sal   = Integer.parseInt(request.getParameter("salary"));
  try {
    Class.forName("com.mysql.cj.jdbc.Driver");
    Connection con = DriverManager.getConnection(
      "jdbc:mysql://localhost:3306/company", "root", "root");
    PreparedStatement ps = con.prepareStatement(
      "INSERT INTO employee VALUES(?,?,?)");
    ps.setInt(1, id);
    ps.setString(2, name);
    ps.setInt(3, sal);
    ps.executeUpdate();
    out.println("Employee Record Inserted Successfully!");
    con.close();
  } catch(Exception e) { out.println(e); }
%>
</body></html>`,
    output: `Employee Record Inserted Successfully!`,
    explanation: "JSP uses scriptlets <% %> to write Java code. PreparedStatement prevents SQL injection. DriverManager connects Java to MySQL using JDBC."
  },

  {
    id: 11,
    title: "JSP – Client Info Using Implicit Objects",
    language: "Java (JSP)",
    question: "Create a JSP page that displays client details (IP address, browser, server name) using implicit objects.",
    code: `<!-- ---- userinfo.jsp ---- -->
<%@ page language="java" %>
<html>
<body>
  <h2>User Information</h2>
  IP Address:  <%= request.getRemoteAddr() %> <br>
  Browser:     <%= request.getHeader("User-Agent") %> <br>
  Server Name: <%= request.getServerName() %> <br>
  <%
    out.println("Welcome User!");
  %>
</body>
</html>`,
    output: `User Information
IP Address:  192.168.1.10
Browser:     Chrome
Server Name: localhost
Welcome User!`,
    explanation: "JSP provides implicit objects like request, response, out, session, etc. request.getRemoteAddr() fetches the client's IP. No imports are needed for implicit objects."
  },

  {
    id: 12,
    title: "JSP – Display Student Records from MySQL",
    language: "Java (JSP)",
    question: "Create a JSP page to connect with database and display all student records in table format.",
    code: `<!-- ---- display.jsp ---- -->
<%@ page import="java.sql.*" %>
<html><body>
<h2>Student Records</h2>
<table border="1">
  <tr>
    <th>Roll No</th>
    <th>Name</th>
    <th>Marks</th>
  </tr>
<%
  try {
    Class.forName("com.mysql.cj.jdbc.Driver");
    Connection con = DriverManager.getConnection(
      "jdbc:mysql://localhost:3306/college", "root", "root");
    Statement stmt = con.createStatement();
    ResultSet rs = stmt.executeQuery("SELECT * FROM student");
    while(rs.next()) {
%>
  <tr>
    <td><%= rs.getInt(1)    %></td>
    <td><%= rs.getString(2) %></td>
    <td><%= rs.getInt(3)    %></td>
  </tr>
<%
    }
    con.close();
  } catch(Exception e) { out.println(e); }
%>
</table>
</body></html>`,
    output: `Roll No | Name  | Marks
1       | Swati | 90
2       | Rahul | 85`,
    explanation: "ResultSet iterates over database rows. rs.getInt() and rs.getString() fetch column values. Data is embedded inside HTML table rows using JSP expressions."
  },

  {
    id: 13,
    title: "Spring MVC – Student Form with Annotations",
    language: "Java (Spring MVC)",
    question: "Create a Spring MVC application to accept Student details (name, email) using a form and display the submitted data using annotations.",
    code: `// ---- Student.java ----
public class Student {
  private String name;
  private String email;
  public String getName()  { return name; }
  public void setName(String name)   { this.name = name; }
  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
}

// ---- StudentController.java ----
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class StudentController {
  @GetMapping("/form")
  public String showForm(Model m) {
    m.addAttribute("student", new Student());
    return "form";
  }
  @PostMapping("/submit")
  public String submitForm(@ModelAttribute("student") Student s) {
    return "result";
  }
}

// ---- form.jsp ----
<form action="submit" method="post">
  Name:  <input type="text" name="name"><br><br>
  Email: <input type="text" name="email"><br><br>
  <input type="submit" value="Submit">
</form>

// ---- result.jsp ----
Name:  \${student.name}  <br>
Email: \${student.email}`,
    output: `Name:  Swati
Email: swati@gmail.com`,
    explanation: "@Controller marks the class as a Spring MVC controller. @GetMapping and @PostMapping handle GET and POST requests. @ModelAttribute binds form data to the model object."
  },

  {
    id: 14,
    title: "Spring MVC – Employee Insert via DAO & Dependency Injection",
    language: "Java (Spring MVC)",
    question: "Create a Spring MVC application to insert employee data into database using DAO class and Dependency Injection (IoC).",
    code: `// ---- Employee.java ----
public class Employee {
  private int id;
  private String name;
  // getters/setters
  public int getId() { return id; }
  public void setId(int id) { this.id = id; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
}

// ---- EmployeeDAO.java ----
import org.springframework.jdbc.core.JdbcTemplate;

public class EmployeeDAO {
  private JdbcTemplate jdbcTemplate;

  // Setter Injection (IoC)
  public void setJdbcTemplate(JdbcTemplate jt) {
    this.jdbcTemplate = jt;
  }
  public void insert(Employee e) {
    String sql = "INSERT INTO employee VALUES(?,?)";
    jdbcTemplate.update(sql, e.getId(), e.getName());
  }
}

// ---- EmployeeController.java ----
@Controller
public class EmployeeController {
  @Autowired EmployeeDAO dao;

  @PostMapping("/save")
  public String save(@ModelAttribute Employee e) {
    dao.insert(e);
    return "success";
  }
}

// ---- applicationContext.xml ----
<bean id="ds" class="org.springframework.jdbc.datasource.DriverManagerDataSource">
  <property name="driverClassName" value="com.mysql.cj.jdbc.Driver"/>
  <property name="url"      value="jdbc:mysql://localhost:3306/company"/>
  <property name="username" value="root"/>
  <property name="password" value="root"/>
</bean>
<bean id="jdbcTemplate" class="org.springframework.jdbc.core.JdbcTemplate">
  <property name="dataSource" ref="ds"/>
</bean>
<bean id="dao" class="EmployeeDAO">
  <property name="jdbcTemplate" ref="jdbcTemplate"/>
</bean>`,
    output: `Employee inserted successfully into database`,
    explanation: "IoC (Inversion of Control) means Spring manages object creation. @Autowired injects EmployeeDAO into the controller. JdbcTemplate simplifies JDBC database operations."
  },

  {
    id: 15,
    title: "Spring Boot MVC – User Registration with Validation",
    language: "Java (Spring Boot)",
    question: "Create a Spring Boot MVC application to accept user registration form with validation and display result.",
    code: `// ---- App.java (Main Class) ----
@SpringBootApplication
public class App {
  public static void main(String[] args) {
    SpringApplication.run(App.class, args);
  }
}

// ---- User.java (Model) ----
import jakarta.validation.constraints.*;

public class User {
  @NotEmpty(message = "Name required")
  private String name;

  @Email(message = "Invalid email")
  private String email;

  // getters/setters
  public String getName()  { return name; }
  public void setName(String name)   { this.name = name; }
  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
}

// ---- UserController.java ----
@Controller
public class UserController {
  @GetMapping("/register")
  public String form(Model m) {
    m.addAttribute("user", new User());
    return "register";
  }

  @PostMapping("/submit")
  public String submit(@Valid @ModelAttribute("user") User u,
                       BindingResult br) {
    if (br.hasErrors()) return "register";
    return "success";
  }
}

// ---- register.jsp ----
<form action="submit" method="post">
  Name:  <input type="text" name="name"><br>
  Email: <input type="text" name="email"><br>
  <input type="submit" value="Register">
</form>`,
    output: `Invalid Input:
  Name required
  Invalid email

Valid Input:
  Registration Successful
  Name: Swati
  Email: swati@gmail.com`,
    explanation: "@Valid triggers Bean Validation. @NotEmpty and @Email are Jakarta validation annotations. BindingResult captures validation errors. Spring Boot auto-configures everything."
  }
];

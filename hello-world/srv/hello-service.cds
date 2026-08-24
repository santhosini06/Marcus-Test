namespace hello;

service HelloService @(path: '/hello') {
  function greet() returns String;
}

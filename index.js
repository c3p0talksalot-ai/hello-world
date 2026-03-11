function hello(name = 'World') {
  return `Hello, ${name}!`;
}

module.exports = { hello };

// Run directly if called from command line
if (require.main === module) {
  console.log(hello('World'));
}
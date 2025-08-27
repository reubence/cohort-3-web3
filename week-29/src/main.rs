macro_rules! say_hello {
    () => { // every callback is called a branch
        println!("Hello World");
    };
}

macro_rules! create_function {
    ($func_name:ident) => {
        fn $func_name() {
            println!("Hello from {}", stringify!($func_name));
        }
    };
}

create_function!(hello);  // This will create a function called "hello"

fn main() {
    say_hello!();
    hello();

    
    
}

// Practicing Macros
struct User {
    username: String,
    age: u32
}

impl Display for User{
    fn fmt(&self, f,){
        
    }
}

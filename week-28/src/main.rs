use chrono::{Utc, Local};
use std::{fmt::Debug, ops::Add};
fn main() {
    println!("Hello, world!");
    let utc = Utc::now();
    let local_time = Local::now();
    println!("{:?}", utc);
    println!("{:?}", local_time);
}

// Traits and Trait Bounds
fn sum<T: Add<Output = T>>(a: T, b: T) -> T {
    return a + b;
}

fn print_variable<T:Debug>(a: T){
    println!("{:?}", a)
}

// Generics and Trait Bounds on Structs
struct Rect<T> {
    width: T,
    height: T,
}

impl<T: std::ops::Mul<Output = T> + Copy> Rect<T> {
    pub fn area(&self) -> T {
        return self.height * self.width
    }
}

// Generics and Trait Bounds on Options/Enums
enum Option<T> {
    Some(T),
    None
}

enum Result<T> {
    Ok(T),
    Err
}

// Defining custom Traits -> Similar to interfaces in TS
trait Shape {
    fn area(&self) -> f32;
}

struct Rect {
    width: f32,
    height: f32
}

impl Shape for Rect {
    fn area(&self) -> f32 {
        return self.width * self.height
	  }
}

	 
 fn get_area(shape: impl Shape) -> f32 {
    return shape.area()
 }


 fn get_area_2<T: Shape>(shape: T) -> f32 {
    return shape.area()
 }

fn get_area_3<T>(shape: T) -> f32
    where T: Shape 
{
        return shape.area()
}
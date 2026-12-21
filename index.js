// let promise = new Promise(function (resolve, reject) {
//     // эта функция выполнится автоматически, при вызове new Promise
//     // через 1 секунду сигнализировать, что задача выполнена с результатом "done"
//     console.log(1);
//     console.log(2);

//     setTimeout(() => resolve
//         ("done"), 5000);
// });
// console.log(promise);
// console.log(3);
// console.log(4);







// -------------------------Потребитель :then,catch---------------------------

// resolve запустить первую функцию, переданную в . then

// let promise = new Promise (function (resolve, reject){
// setTimeout(()=> reject ("ОШИБКА ПРИ ПОДКЛЮЧЕНИИ"),1000)
// });
// console.log(promise);

// promise.catch(
//      error => alert(error) //не будет запущена
// );

new Promise((resolve, reject) => {
  setTimeout(() => resolve("value"), 2000);
})
  .finally(() => alert("Промис завершён")) // срабатывает первым
  .then(result => alert(result)); // <-- .then показывает "value"
const college = {
    name: 'vnc',
    class: ['11','12'],
    events: ['21 feb', 'fair'],
    unique: {
        color: 'blue'
    }
}
college.unique.color = 'reeed'

// console.log(college.unique.color)
delete college.class
console.log(college)
import { it, expect } from 'vitest';
import { sum } from './sum';
import { CourseMapper } from './CourseMapper';

it('should convert an CourseAPI to a CourseDomain', () => {
    const course = CourseMapper.toDomain({
        course: {
            name: 'Teste do curso'
        }
    })
    expect(course).toEqual({
        name: 'Teste do curso'
    })
})

it('should return 0 when the results is NaN', () => {
    const result = sum(1, NaN)
    expect(result).toBe(0)
})

# Create sample parts
Part.create!(part_number: '1001', part_name: 'Steel Component A')
Part.create!(part_number: '1002', part_name: 'Aluminum Alloy B')
Part.create!(part_number: '2001', part_name: 'Plastic Housing C')
Part.create!(part_number: '2002', part_name: 'Rubber Seal D')
Part.create!(part_number: '3001', part_name: 'Copper Wire E')

# Create sample users
User.create!(
  first_name: 'John',
  last_name: 'Doe',
  email: 'iqc@example.com',
  password: 'password123',
  department: 'IQC'
)

User.create!(
  first_name: 'Jane',
  last_name: 'Smith',
  email: 'lab@example.com',
  password: 'password123',
  department: 'Materials Laboratory'
)


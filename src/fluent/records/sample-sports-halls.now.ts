import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample Sports Hall Inventory Records
Record({
    $id: Now.ID['sports_hall_1'],
    table: 'x_1952810_sports_h_sports_hall',
    data: {
        name: 'Main Basketball Court',
        location: 'Building A - Ground Floor',
        capacity: 200,
        available_sports: 'Basketball, Volleyball, Badminton',
        status: 'available',
        description: 'Large indoor court with professional basketball equipment and seating for 200 spectators'
    }
})

Record({
    $id: Now.ID['sports_hall_2'],
    table: 'x_1952810_sports_h_sports_hall',
    data: {
        name: 'Multipurpose Sports Hall',
        location: 'Building B - First Floor',
        capacity: 150,
        available_sports: 'Table Tennis, Badminton, Martial Arts',
        status: 'available',
        description: 'Versatile space suitable for multiple indoor sports activities with retractable nets and equipment storage'
    }
})

Record({
    $id: Now.ID['sports_hall_3'],
    table: 'x_1952810_sports_h_sports_hall',
    data: {
        name: 'Football Indoor Facility',
        location: 'Building C - Ground Floor',
        capacity: 300,
        available_sports: 'Indoor Football, Futsal',
        status: 'available',
        description: 'Indoor football facility with artificial turf and professional lighting system'
    }
})

Record({
    $id: Now.ID['sports_hall_4'],
    table: 'x_1952810_sports_h_sports_hall',
    data: {
        name: 'Tennis Court Complex',
        location: 'Building D - All Floors',
        capacity: 100,
        available_sports: 'Tennis, Squash',
        status: 'maintenance',
        description: 'Four indoor tennis courts with climate control - currently under maintenance'
    }
})

Record({
    $id: Now.ID['sports_hall_5'],
    table: 'x_1952810_sports_h_sports_hall',
    data: {
        name: 'Swimming Pool Hall',
        location: 'Building E - Ground Floor',
        capacity: 80,
        available_sports: 'Swimming, Water Polo, Diving',
        status: 'available',
        description: 'Olympic-size swimming pool with diving boards and spectator seating'
    }
})
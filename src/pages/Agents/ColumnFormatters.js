import { formatDate } from 'helpers/data-formatters';
import React from 'react';
import { Badge } from 'reactstrap';


const Name = (cell) => {
    return cell.value || '-';
};

const Date = cell => {
    return formatDate(cell.value)
}

export {
    Name, Date
};
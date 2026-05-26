import { CarIcon } from '@/components';
import { Button } from '@/components/UI';

import { WINNERS_LIMIT } from '@/constants';

import type { WinnerWithCar, WinnersSortField } from '@/types';

interface WinnersTableProps {
  winners: WinnerWithCar[];
  page: number;
  getSortMark: (field: WinnersSortField) => string;
  onSort: (field: WinnersSortField) => void;
}

function WinnersTable({ winners, page, getSortMark, onSort }: WinnersTableProps) {
  return (
    <table className="winners-table">
      <thead>
        <tr>
          <th>№</th>
          <th>Car</th>
          <th>Name</th>
          <th>
            <Button
              className="winners-sort-button"
              type="button"
              variant="secondary"
              onClick={() => onSort('wins')}
            >
              Wins{getSortMark('wins')}
            </Button>
          </th>
          <th>
            <Button
              className="winners-sort-button"
              type="button"
              variant="secondary"
              onClick={() => onSort('time')}
            >
              Best time{getSortMark('time')}
            </Button>
          </th>
        </tr>
      </thead>

      <tbody>
        {winners.map((winner, index) => (
          <tr key={winner.id}>
            <td>{(page - 1) * WINNERS_LIMIT + index + 1}</td>
            <td>
              <CarIcon color={winner.color} />
            </td>
            <td>{winner.name}</td>
            <td>{winner.wins}</td>
            <td>{winner.time} sec</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default WinnersTable;

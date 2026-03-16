import Dress from './dressFromAPI'
import User from './userFromAPI'
export default class Rantel{
 rental_id !: number

  start_date !: Date
  end_date !:Date
 total_price !: number
  user ?: User

dresses!: Dress[]
}
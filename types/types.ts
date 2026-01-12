export interface DefaultAttributes {
  id?: string;
  deletedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IAdmin extends DefaultAttributes {
    roleId: string
    name: string
    email: string
    phoneNumber: string
    gender: "male" | "female"
    password: string
    isActive: boolean
    meta: Record<string, any>
    role?: string
}

export interface IUser extends DefaultAttributes {
    fullName: string
    email: string
    phoneNumber: string
    isActive: boolean
    password: string
    verified: boolean
    lastLoginDate: Date
    profilePhoto?: string
    totalTickets: number
    totalTicketWon: number
    customerId: string
    meta: Record<string, any>
}

export type IDrawWinner = {
  userId: string;
  name: string;
  ticketId: string;
  ticketNumber: string;
  prizeStatus: "pending" | "in-transit" | "delivered";
};

export type TDraw = {
  title: string;
  description: string;
  videoUrl: string;
  winners: Array<{
    userId: string;
    name: string;
    ticketId: string;
    ticketNumber: string;
    prizeStatus: "pending" | "in-transit" | "delivered";
  }>;
  unlocked: boolean;
  prize: string;
  imageUrl: string;
};

export interface IDraw extends DefaultAttributes {
  title: string;
  adminId: string;
  isActive: boolean;
  numberOfTicketForSale: number;
  ticketPrice: number;
  winners: Array<{
    userId: string;
    name: string;
    ticketId: string;
    ticketNumber: string;
    prizeStatus: "pending" | "in-transit" | "delivered";
  }>;
  meta: Record<string, any>;
  grandDraw: Array<TDraw>; // 100%
  seconDTierDraw: Array<TDraw>; // 50%
  thirdTierDraw: Array<TDraw>; //75%
  startDate: Date;
  endDate: Date;
}

export interface IGame extends DefaultAttributes {
  name: string;
  description: string;
  rank: number;
}

export interface ISubscriber extends DefaultAttributes {
  phoneNumber: string;
  game: string;
  gameFrequency: IGameFrequency;
  isActive: boolean;
  subscriptionEndDate?: Date;
  meta: Record<string, any>;
}

export interface IGameFrequency extends DefaultAttributes {
  game: string;
  frequency: GAME_FREQUENCY;
  type: GAME_TYPE;
  price: number;
  reward: number;
  isActive: boolean;
  rtp: number;
  noOfWinners: number;
}

export interface ITicket extends DefaultAttributes {
    drawId: string
    userId: string
    ticketNumber: string
    isWinner?: boolean
    amount: number
    isActive: boolean
    meta: Record<string, any>
}

export type GAME_FREQUENCY =
  | "instant-win"
  | "every-5-minutes"
  | "every-hour"
  | "daily"
  | "weekly"
  | "monthly";
export type GAME_TYPE = "keno" | "lottery" | "raffle";

export interface IWinner extends DefaultAttributes {
  game: string;
  gameFrequency: GAME_FREQUENCY;
  startDate: Date;
  endDate: Date;
  winningPhoneNumber: string;
  reward: number;
  subscription: number;
}

export interface ITransaction extends DefaultAttributes {
  reference: string;
  amount: number;
  type: "credit" | "debit";
  description: string;
  meta: Record<string, any>;
  phoneNumber: string;
}

export interface ITransactionOverview {
  totalPayout: number;
  totalDeposit: number;
}

import {toaster} from "@/components/ui";
import type {AppError} from "@/model";

export function lobbyError(err: AppError, defaultMessage: string = "Failed to interact with lobby") {
    if (err.kind === "api" && err.status === 409) {
        switch (err.code) {
            case "LOBBY_ALREADY_HAS_HOST":
                toaster.create({type: "error", title: "The lobby already has a host"})
                return
            case "LOBBY_ENDED":
                toaster.create({type: "error", title: "The lobby has ended"})
                return
            case "LOBBY_IN_PROGRESS":
                toaster.create({type: "error", title: "The lobby is already in progress"})
                return
            case "LOBBY_SIZE_LIMIT":
                toaster.create({type: "error", title: "The lobby's size limit has been reached"})
                return
            case "MATCHMAKING_CLOSED":
                toaster.create({type: "error", title: "The lobby's matchmaking is closed"})
                return
            case "PLAYER_IN_ACTIVE_LOBBY":
                toaster.create({type: "error", title: "You are already in an active lobby"})
                return
            case "PLAYER_IN_LOBBY":
                toaster.create({type: "error", title: "You are already in this lobby"})
                return
            case "PLAYER_IS_NOT_HOST":
                toaster.create({type: "error", title: "You are not the host of this lobby"})
                return
            case "PLAYER_NOT_IN_LOBBY":
                toaster.create({type: "error", title: "You are not in this lobby"})
                return
            case "GAME_NOT_PURCHASED":
                toaster.create({type: "error", title: "You have not purchased this game yet"})
                return
            case "GAME_NOT_ACTIVE":
                toaster.create({type: "error", title: "The game is not active"})
                return
            default:
                toaster.create({type: "error", title: defaultMessage})
        }
    } else {
        toaster.create({type: "error", title: defaultMessage})
    }
}

export function purchaseError(err: AppError, defaultMessage: string = "Failed to interact with purchase") {
    if (err.kind === "api" && err.status === 409) {
        switch (err.code) {
            case "GAME_ALREADY_OWNED":
                toaster.create({type: "error", title: "You already own this game"})
                return
            case "PURCHASE_ALREADY_CANCELED":
                toaster.create({type: "error", title: "This purchase has already been canceled"})
                return
            case "PURCHASE_ALREADY_COMPLETED":
                toaster.create({type: "error", title: "This purchase has already been completed"})
                return
            case "PURCHASE_NOT_OWNED_BY_PLAYER":
                toaster.create({type: "error", title: "You don't own this purchase"})
                return
            default:
                toaster.create({type: "error", title: defaultMessage})
        }
    } else {
        toaster.create({type: "error", title: defaultMessage})
    }
}

export function friendshipError(err: AppError, defaultMessage: string = "Failed to interact with friendship") {
    if (err.kind === "api" && err.status === 409) {
        switch (err.code) {
            case "FRIENDSHIP_ALREADY_ACCEPTED":
                toaster.create({type: "error", title: "Friendship already accepted"})
                return
            case "FRIENDSHIP_EXISTS":
                toaster.create({type: "error", title: "Friendship with this player already exists"})
                return
            case "PLAYER_NOT_IN_FRIENDSHIP":
                toaster.create({type: "error", title: "You are not in this friendship"})
                return
            case "PLAYER_IS_NOT_RECEIVER":
                toaster.create({type: "error", title: "Only the receiver can accept or reject the request"})
                return
            case "RECEIVER_IS_SENDER":
                toaster.create({type: "error", title: "You cannot send a request to yourself"})
                return
            case "PLAYER_USERNAME_NOT_FOUND":
                toaster.create({type: "error", title: "This player could not be found"})
                return
            default:
                toaster.create({type: "error", title: defaultMessage})
        }
    } else {
        toaster.create({type: "error", title: defaultMessage})
    }
}

export function libraryError(err: AppError, defaultMessage: string = "Failed to interact with library") {
    if (err.kind === "api" && err.status === 409) {
        switch (err.code) {
            case "GAME_ALREADY_FAVOURITE":
                toaster.create({type: "error", title: "This game is already marked as favourite"})
                return
            case "GAME_NOT_IN_FAVOURITES":
                toaster.create({type: "error", title: "This game is not marked as favourite"})
                return
            default:
                toaster.create({type: "error", title: defaultMessage})
        }
    } else {
        toaster.create({type: "error", title: defaultMessage})
    }
}

export function chatError(err: AppError, defaultMessage: string = "Failed to interact with chat") {
    if (err.kind === "api" && err.status === 409) {
        switch (err.code) {
            case "AI_SERVICE_COMMUNICATION_ERROR":
                toaster.create({type: "error", title: "Error communicating with AI service"})
                return
            default:
                toaster.create({type: "error", title: defaultMessage})
        }
    } else {
        toaster.create({type: "error", title: defaultMessage})
    }
}
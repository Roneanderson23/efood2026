class Game {
  description: string
  image: string
  id: number
  title: string
  infos: string[]

  constructor(
    id: number,
    description: string,
    image: string,
    title: string,
    infos: string[]
  ) {
    this.description = description
    this.id = id
    this.image = image
    this.infos = infos
    this.title = title
  }
}

export default Game

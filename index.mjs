import express from 'express'
import { faker } from '@faker-js/faker'

const app = express()

app.set('view engine', 'ejs')
app.use(express.static('public'))

const url = 'https://rickandmortyapi.com/api'

app.get('/', async (req, res) => {
  const charRes = await fetch(`${url}/character`)
  const charData = await charRes.json()
  const epRes = await fetch(`${url}/episode`)
  const epData = await epRes.json()
  const locRes = await fetch(`${url}/location`)
  const locData = await locRes.json()
  res.render('home', { characters: charData.results.slice(0, 3), episodes: epData.results.slice(0, 3), locations: locData.results.slice(0, 3) })
})

app.get('/characters', async (req, res) => {
  const page = Number(req.query.page) || 1
  const response = await fetch(`${url}/character?page=${page}`)
  const data = await response.json()
  res.render('characters', { characters: data.results, info: data.info, page })
})

app.get('/episodes', async (req, res) => {
  const page = Number(req.query.page) || 1
  const response = await fetch(`${url}/episode?page=${page}`)
  const data = await response.json()
  res.render('episodes', { episodes: data.results, info: data.info, page })
})

app.get('/locations', async (req, res) => {
  const page = Number(req.query.page) || 1
  const response = await fetch(`${url}/location?page=${page}`)
  const data = await response.json()
  res.render('locations', { locations: data.results, info: data.info, page })
})

app.get('/search', async (req, res) => {
  const name = req.query.name
  if(!name){
    res.render('search', { characters: null, name: '' })
    return
  }
  const response = await fetch(`${url}/character/?name=${name}`)
  const data = await response.json()
  res.render('search', { characters: data.results || [], name })
})

app.get('/travelers', (req, res) => {
  const travelers = []

  for(let i = 0; i < 6; i++){
    travelers.push({
      name: faker.person.fullName(),
      planet: faker.location.city(),
      job: faker.person.jobTitle(),
      code: faker.string.alphanumeric(6)
    })
  }

  res.render('travelers', { travelers })
})

app.listen(3000, () => {
  console.log('server started')
})
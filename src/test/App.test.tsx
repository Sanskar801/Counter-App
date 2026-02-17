import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('App component', () => {
	it('renders heading, logos and docs text', () => {
		render(<App />)
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/vite \+ react/i)
		expect(screen.getByText(/Click on the Vite and React logos to learn more/i)).toBeInTheDocument()
		expect(screen.getByText(/Edit/)).toBeInTheDocument()
	})

	it('renders logos with correct alt text and links', () => {
		render(<App />)
		const viteImg = screen.getByAltText(/Vite logo/i)
		const reactImg = screen.getByAltText(/React logo/i)
		expect(viteImg).toBeInTheDocument()
		expect(reactImg).toBeInTheDocument()
		const viteLink = viteImg.closest('a')
		const reactLink = reactImg.closest('a')
		expect(viteLink).toHaveAttribute('href', 'https://vite.dev')
		expect(reactLink).toHaveAttribute('href', 'https://react.dev')
	})

	it('increments the counter when the button is clicked', async () => {
		render(<App />)
		const user = userEvent.setup()
		const button = screen.getByRole('button', { name: /count is 0/i })
		expect(button).toBeInTheDocument()
		await user.click(button)
		expect(button).toHaveTextContent(/count is 1/i)
		await user.click(button)
		expect(button).toHaveTextContent(/count is 2/i)
	})

	it('renders the code snippet referencing src/App.tsx', () => {
		render(<App />)
		const code = screen.getByText(/src\/App.tsx/i)
		expect(code).toBeInTheDocument()
		expect(code.tagName.toLowerCase()).toBe('code')
	})
})


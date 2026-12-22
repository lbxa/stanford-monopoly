import type {ComponentProps} from 'react';

/*!
 * shadcn/ui Card, adapted for the offline React build.
 * MIT License, Copyright (c) 2023 shadcn
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
export function Card({size='default',...props}: ComponentProps<'div'> & {size?:'default'|'sm'}) {
  return <div data-slot="card" data-size={size} {...props} />;
}

export function CardHeader(props: ComponentProps<'div'>) {
  return <div data-slot="card-header" {...props} />;
}

export function CardTitle(props: ComponentProps<'h3'>) {
  return <h3 data-slot="card-title" {...props} />;
}

export function CardAction(props: ComponentProps<'div'>) {
  return <div data-slot="card-action" {...props} />;
}

export function CardContent(props: ComponentProps<'div'>) {
  return <div data-slot="card-content" {...props} />;
}

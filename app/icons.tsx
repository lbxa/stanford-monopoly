import {forwardRef, type ComponentPropsWithoutRef} from 'react';
import icons from './hugeicons.json';

/*!
 * Hugeicons Stroke Rounded · MIT License
 * Copyright (c) 2025 Hugeicons
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
export type IconName = keyof typeof icons;
type IconProps = Omit<ComponentPropsWithoutRef<'svg'>, 'name'> & {name: IconName};

export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon({name, ...props}, ref) {
  return <svg ref={ref} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" {...props} data-hugeicon={name} aria-hidden="true" focusable="false">
    {icons[name].map((shape, i) => 'd' in shape
      ? <path key={i} {...shape} />
      : <circle key={i} {...shape} />)}
  </svg>;
});
